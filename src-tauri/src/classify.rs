//! 归类请求的纯逻辑。账本和网络放在 main.rs，这里只处理文本和判定。

pub const CLASSIFY_URL: &str = "https://classify.sakisaki.top/v1/classify";
pub const CLASSIFY_MIN_CONFIDENCE: f64 = 0.7;
pub const CLASSIFY_BATCH: usize = 8;
const MAX_REQUEST_BYTES: usize = 28 * 1024;

#[derive(Clone, serde::Serialize)]
pub struct ClassifyInput {
    pub name: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub description: Option<String>,
}

pub enum JudgeDecision {
    /// 传输层或上游没有给出可用置信度，不记账，下次再试。
    Retry,
    /// 已经有置信度。低于门槛或标签不在目录里时只记账，不写标签。
    Record { apply_tag: bool, confidence: f64 },
}

/// 与分类代理的 clean 一致：控制字符换成空格，空白折叠，再按字符截断。
pub fn clean_text(value: &str, max_chars: usize) -> String {
    let mut cleaned = String::new();
    let mut pending_space = false;
    for ch in value.chars() {
        let is_control = (ch as u32) < 0x20 || ch == '\u{7f}';
        if is_control || ch.is_whitespace() {
            if !cleaned.is_empty() {
                pending_space = true;
            }
            continue;
        }
        if pending_space {
            cleaned.push(' ');
            pending_space = false;
        }
        cleaned.push(ch);
    }
    cleaned.chars().take(max_chars).collect()
}

/// Limit transfer to the displayed summary. Best effort only, not a secret scanner.
pub fn summary(text: &str) -> String {
    let mut hide_next = false;
    let mut result = Vec::new();
    for word in text.split_whitespace() {
        let lower = word.to_ascii_lowercase();
        let credential = [
            "bearer", "password", "api_key", "api-key", "apikey", "token", "secret", "密码", "密钥",
        ]
        .iter()
        .any(|key| lower.trim_matches(|c: char| !c.is_alphanumeric()).eq(*key));
        let sensitive = hide_next
            || credential
            || word.contains(['@', '/', '\\'])
            || [
                "sk-",
                "ghp_",
                "github_pat_",
                "api_key=",
                "apikey=",
                "password=",
                "token=",
                "secret=",
                "-----begin",
            ]
            .iter()
            .any(|part| lower.contains(part))
            || word.chars().filter(|c| c.is_ascii_alphanumeric()).count() >= 32;
        hide_next = credential || (hide_next && matches!(word, "=" | ":" | "："));
        result.push(if sensitive { "[已隐藏]" } else { word });
        if result.len() >= 600 {
            break;
        }
    }
    clean_text(&result.join(" "), 600).trim().to_owned()
}

pub fn sendable_name(name: &str) -> bool {
    !name.is_empty()
        && name.chars().count() <= 80
        && !name.contains(['@', '/', '\\', ':'])
        && clean_text(name, 80) == name
}

pub fn decide_judgment(
    tag_id: Option<&str>,
    confidence: Option<f64>,
    error: Option<&str>,
    tag_known: bool,
) -> JudgeDecision {
    if error.is_some_and(|value| !value.is_empty()) {
        return JudgeDecision::Retry;
    }
    let Some(confidence) = confidence else {
        return JudgeDecision::Retry;
    };
    if !confidence.is_finite() {
        return JudgeDecision::Retry;
    }
    let confidence = (confidence * 10_000.0).round() / 10_000.0;
    if !(0.0..=1.0).contains(&confidence) {
        return JudgeDecision::Retry;
    }
    let apply_tag = confidence >= CLASSIFY_MIN_CONFIDENCE
        && tag_id.is_some_and(|id| tag_known && !id.is_empty());
    JudgeDecision::Record {
        apply_tag,
        confidence,
    }
}

pub fn fit_request(install_id: &str, skills: &mut Vec<ClassifyInput>) -> String {
    let mut body = encode_request(install_id, skills);
    while skills.len() > 1 && body.len() > MAX_REQUEST_BYTES {
        skills.pop();
        body = encode_request(install_id, skills);
    }
    body
}

fn encode_request(install_id: &str, skills: &[ClassifyInput]) -> String {
    let mut payload = serde_json::json!({
        "installId": install_id,
        "skills": skills,
    });
    if skills.first().is_some_and(|s| s.description.is_some()) {
        payload["scope"] = "metadata-v2".into();
    }
    payload.to_string()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn clean_text_collapses_controls_and_limits_chars() {
        assert_eq!(clean_text("  a \n\n b  ", 80), "a b");
        assert_eq!(clean_text("你好世界", 2), "你好");
        assert_eq!(clean_text("a\u{0001}b", 80), "a b");
    }

    #[test]
    fn sendable_name_rejects_dirty_names() {
        assert!(sendable_name("frontend-design"));
        assert!(!sendable_name("a  b"));
        assert!(!sendable_name(""));
        assert!(!sendable_name("a\nb"));
        assert!(!sendable_name("user@example.org"));
        assert!(!sendable_name("private/path"));
        assert!(!sendable_name("C:\\private"));
    }

    #[test]
    fn threshold_records_low_confidence_without_applying() {
        match decide_judgment(Some("coding"), Some(0.69), None, true) {
            JudgeDecision::Record {
                apply_tag,
                confidence,
            } => {
                assert!(!apply_tag);
                assert!((confidence - 0.69).abs() < f64::EPSILON);
            }
            JudgeDecision::Retry => panic!("low confidence still counts as judged"),
        }
    }

    #[test]
    fn threshold_applies_known_tag_at_or_above_point_seven() {
        match decide_judgment(Some("frontend"), Some(0.7), None, true) {
            JudgeDecision::Record { apply_tag, .. } => assert!(apply_tag),
            JudgeDecision::Retry => panic!("0.7 should apply"),
        }
    }

    #[test]
    fn errors_retry_and_unknown_tags_do_not_apply() {
        assert!(matches!(
            decide_judgment(Some("frontend"), Some(1.0), Some("bad_upstream"), true),
            JudgeDecision::Retry
        ));
        match decide_judgment(Some("nope"), Some(0.9), None, false) {
            JudgeDecision::Record { apply_tag, .. } => assert!(!apply_tag),
            JudgeDecision::Retry => panic!("unknown tag is still a judgment"),
        }
        assert!(matches!(
            decide_judgment(None, None, None, true),
            JudgeDecision::Retry
        ));
    }

    #[test]
    fn fit_request_shrinks_until_the_body_fits() {
        let mut skills = vec![
            ClassifyInput {
                name: "字".repeat(80),
                description: None
            };
            120
        ];
        assert!(encode_request("install-id", &skills).len() > MAX_REQUEST_BYTES);
        let body = fit_request("install-id", &mut skills);
        assert!(!skills.is_empty() && skills.len() < 120);
        assert!(body.len() <= 28 * 1024);
        assert!(body.contains("\"installId\":\"install-id\""));
        assert!(!body.contains("\"model\""));
    }
}
