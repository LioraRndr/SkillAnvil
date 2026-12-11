//! 归类请求的纯逻辑。门禁、账本和网络放在 main.rs，这里只处理文本和判定。

pub const CLASSIFY_URL: &str = "https://classify.sakisaki.top/v1/classify";
pub const CLASSIFY_MIN_CONFIDENCE: f64 = 0.7;
pub const CLASSIFY_BATCH: usize = 8;
const MAX_REQUEST_BYTES: usize = 28 * 1024;

#[derive(Clone)]
pub struct ClassifyInput {
    pub name: String,
    pub description: String,
    pub excerpt: String,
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

pub fn sendable_name(name: &str) -> bool {
    !name.is_empty() && name.chars().count() <= 80 && clean_text(name, 80) == name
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
    while skills.len() > 1 && encode_request(install_id, skills).len() > MAX_REQUEST_BYTES {
        skills.pop();
    }
    let mut body = encode_request(install_id, skills);
    while skills.len() == 1 && body.len() > MAX_REQUEST_BYTES && !skills[0].excerpt.is_empty() {
        let count = skills[0].excerpt.chars().count();
        let keep = count.saturating_mul(3) / 4;
        if keep == 0 || keep >= count {
            skills[0].excerpt.clear();
        } else {
            skills[0].excerpt = skills[0].excerpt.chars().take(keep).collect();
        }
        body = encode_request(install_id, skills);
    }
    body
}

fn encode_request(install_id: &str, skills: &[ClassifyInput]) -> String {
    let payload = serde_json::json!({
        "installId": install_id,
        "skills": skills.iter().map(|skill| serde_json::json!({
            "name": skill.name,
            "description": skill.description,
            "excerpt": skill.excerpt,
        })).collect::<Vec<_>>(),
    });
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
        let mut skills = vec![ClassifyInput {
            name: "writing-skill".into(),
            description: "x".repeat(400),
            excerpt: "字".repeat(8000),
        }];
        let body = fit_request("install-id", &mut skills);
        assert!(body.len() <= 28 * 1024);
        assert!(body.contains("\"installId\":\"install-id\""));
        assert!(!body.contains("\"model\""));
    }
}
