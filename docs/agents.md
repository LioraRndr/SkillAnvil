# Agent directories · Agent 目录

[English overview](../README.md) · [简体中文](../README.zh-CN.md) · [安装检测](agent-installation-detection.md)

This list follows the source tree. Check [Releases](https://github.com/LioraRndr/SkillAnvil/releases/latest) for the installed version. The first root is the sync destination. Project roots must be added manually. A directory preset does not guarantee automatic loading, cloud availability or an installed client.

## 如何读这份表

- 主目录的第一项是默认同步目标。其余路径用于扫描。多个工具可读取同一个目录，例如 `~/.agents/skills`，写入一次即可影响多个客户端。
- 「检测」列标明安装证据。仅有配置目录不能证明已安装。项目、远程、容器和 WSL 的路径需在对应环境中单独配置。
- 目录包按 `<名称>/SKILL.md` 管理。只有单个 Markdown 文件的技能、托管市场、插件缓存不一定能在这里找到。
- 现有用户的已保存路径和顺序保留。如果想扫描另一个共享目录，可在「设置 → Agent 目录」逐行添加。
- **MiniMax Code** 用 `mcode` 启动。[安装目录](https://github.com/MiniMax-AI/minimax-code#installation)与[数据目录](https://github.com/MiniMax-AI/minimax-code/blob/main/packages/local-runtime/src/skills/roots.ts)分开。优先采用有效的 `MINIMAX_DATA_DIR`，未设置时也识别 `MAVIS_DATA_DIR`，默认是 `~/.minimax`。命名配置需手动指定 `~/.minimax-<profile>/skills`。外部目录受[加载设置](https://github.com/MiniMax-AI/minimax-code/blob/main/packages/config/src/skills-config.ts)控制。

## 核对范围

2026-12-12 核对。按客户端和目录类型区分，共 82 项。43 项提供产品目录，37 项采用安装器的兼容路径，另有 2 项是手动读取或导入说明。资料核对和模拟目录测试不代表在全部客户端或操作系统上完成实机验证。

- [Devin Desktop](https://docs.devin.ai/desktop/devin-local/customizations) 和 [CLI](https://docs.devin.ai/cli/extensibility/skills/overview) 的项目目录保留 Windsurf 兼容项。CLI 也读取 Kiro 目录，Windows 默认路径见下表。
- Cursor 的文档入口已转至 Grok Agents Window。旧版兼容路径仍列出，实际读取范围取决于客户端。Roo Code 保留归档版本的目录。
- TRAE 国内版与国际版的部分文档需要动态加载。CLI 2.0 文档确认了 `/skills`，未明确沿用所有旧路径，使用前请在客户端确认。WorkBuddy 只管理本地自定义技能，市场和云端走客户端导入。
- 兼容目录依据 [Vercel Skills 的固定版本](https://github.com/vercel-labs/skills/blob/d6a9216cb6f70efaec9906aa923dd4a3d4b1f5a3/src/agents/definitions.ts)。Eve 和 PromptScript 只有项目路径，未添加全局目标。Universal 是通用选项。旧 Windsurf 和 Zenflow 目录分别由 Devin 和 Zencoder 覆盖。
- 图标优先使用产品站点和图标库的本地资源，缺少合适图标时用首字母。[来源与授权](../public/third-party-notices.txt)。

## 主流客户端

| Agent | 用户目录 | 项目目录 | 检测 |
| --- | --- | --- | --- |
| [Claude Code](https://code.claude.com/docs/en/skills) | `$CLAUDE_CONFIG_DIR/skills` | `.claude/skills` | claude / 插件 |
| [Cursor](https://docs.grok.com/build/agents-window/skills) | `~/.cursor/skills`<br>`~/.agents/skills`<br>`~/.claude/skills`<br>`~/.codex/skills` | `.agents/skills`<br>`.cursor/skills`<br>`.claude/skills`<br>`.codex/skills` | cursor / cursor-agent / 应用 |
| [GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills) | `~/.copilot/skills`<br>`~/.agents/skills` | `.github/skills`<br>`.agents/skills`<br>`.claude/skills` | copilot / 插件 |
| [Codex](https://learn.chatgpt.com/docs/build-skills) | `~/.agents/skills`<br>`$CODEX_HOME/skills` | `.agents/skills`<br>`.codex/skills` | codex / 应用 / 插件 |
| [Antigravity IDE](https://antigravity.google/docs/skills) | `~/.gemini/config/skills`<br>`~/.gemini/antigravity/skills` | `.agents/skills`<br>`.agent/skills` | antigravity / agy / 应用 |
| [Antigravity CLI](https://antigravity.google/docs/skills) | `~/.gemini/antigravity-cli/skills`<br>`~/.gemini/config/skills`<br>`~/.gemini/skills` | `.agents/skills`<br>`.agent/skills` | agy |
| [Devin Desktop](https://docs.devin.ai/desktop/devin-local/customizations) | `$XDG_CONFIG_HOME/devin/skills`<br>`~/.codeium/windsurf/skills`<br>`~/.agents/skills` | `.devin/skills`<br>`.windsurf/skills`<br>`.agents/skills` | windsurf / 应用 |
| [Devin CLI](https://docs.devin.ai/cli/extensibility/skills/overview) | `$XDG_CONFIG_HOME/devin/skills`<br>`~/.codeium/windsurf/skills`<br>`~/.agents/skills`<br>`~/.kiro/skills`<br>Windows<br>`$APPDATA/devin/skills`<br>`~/.codeium/windsurf/skills`<br>`~/.agents/skills`<br>`~/.kiro/skills` | `.devin/skills`<br>`.windsurf/skills`<br>`.agents/skills`<br>`.kiro/skills` | devin |
| [MiniMax Code](https://github.com/MiniMax-AI/minimax-code/blob/main/packages/local-runtime/src/skills/roots.ts) | `$MINIMAX_DATA_DIR/skills`<br>`~/.claude/skills`<br>`~/.codex/skills`<br>`~/.agents/skills` | `.minimax/skills`<br>`.claude/skills`<br>`.agents/skills` | mcode |

## 开源与终端 Agent

| Agent | 用户目录 | 项目目录 | 检测 |
| --- | --- | --- | --- |
| [OpenCode](https://opencode.ai/docs/skills/) | `$XDG_CONFIG_HOME/opencode/skills`<br>`~/.agents/skills`<br>`~/.claude/skills` | `.opencode/skills`<br>`.agents/skills`<br>`.claude/skills` | opencode / 应用 |
| [DeepSeek Harness](https://deepseek-harness.github.io/deepseek-harness/en/reference/subsystems/skills) | `$DSH_HOME/skills`<br>`$DSH_AGENTS_HOME/skills` | `.dsh/skills`<br>`.agents/skills` | dsh |
| [Gemini CLI](https://geminicli.com/docs/cli/skills/) | `~/.agents/skills`<br>`~/.gemini/skills` | `.agents/skills`<br>`.gemini/skills` | gemini |
| [Pi](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/skills.md) | `~/.pi/agent/skills`<br>`~/.agents/skills` | `.pi/skills`<br>`.agents/skills` | pi |
| [OpenHands](https://docs.openhands.dev/overview/skills) | `~/.agents/skills`<br>`~/.openhands/skills` | `.agents/skills`<br>`.openhands/skills` | openhands |
| [Cline](https://docs.cline.bot/customization/skills) | `~/.cline/skills` | `.cline/skills`<br>`.clinerules/skills`<br>`.claude/skills` | cline / 插件 |
| [Goose](https://github.com/aaif-goose/goose/blob/main/documentation/docs/guides/context-engineering/using-skills.md) | `~/.agents/skills`<br>`$XDG_CONFIG_HOME/goose/skills`<br>`~/.claude/skills` | `.agents/skills`<br>`.goose/skills`<br>`.claude/skills` | goose / 应用 |
| [Aider](https://aider.chat/docs/usage/conventions.html) | — | — | aider |
| [Warp](https://docs.warp.dev/agents/capabilities/skills) | `~/.agents/skills`<br>`~/.warp/skills`<br>`~/.claude/skills`<br>`~/.codex/skills`<br>`~/.cursor/skills`<br>`~/.gemini/skills`<br>`~/.copilot/skills`<br>`~/.factory/skills`<br>`~/.github/skills`<br>`~/.opencode/skills`<br>`~/.kiro/skills` | `.agents/skills`<br>`.warp/skills`<br>`.claude/skills`<br>`.codex/skills`<br>`.cursor/skills`<br>`.gemini/skills`<br>`.copilot/skills`<br>`.factory/skills`<br>`.github/skills`<br>`.opencode/skills`<br>`.kiro/skills` | warp-terminal / 应用 |
| [Kilo Code](https://kilo.ai/docs/customize/skills) | `~/.kilo/skills`<br>`~/.agents/skills` | `.kilo/skills`<br>`.agents/skills` | kilo / 插件 |
| [Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/features/skills/) | `~/.qwen/skills`<br>`~/.agents/skills` | `.qwen/skills`<br>`.agents/skills` | qwen |
| [Grok Build](https://github.com/xai-org/grok-build/blob/main/crates/codegen/xai-grok-pager/docs/user-guide/08-skills.md) | `$GROK_HOME/skills`<br>`~/.agents/skills`<br>`~/.claude/skills`<br>`~/.cursor/skills` | `.grok/skills`<br>`.agents/skills`<br>`.claude/skills`<br>`.cursor/skills` | grok |
| [Kiro CLI](https://kiro.dev/docs/skills/) | `~/.kiro/skills`<br>`~/.agents/skills` | `.kiro/skills`<br>`.agents/skills` | kiro-cli |
| [Amp](https://ampcode.com/docs/customize/skills) | `$XDG_CONFIG_HOME/agents/skills`<br>`~/.agents/skills`<br>`$XDG_CONFIG_HOME/amp/skills`<br>`~/.claude/skills` | `.agents/skills`<br>`.claude/skills` | amp |
| [Augment](https://docs.augmentcode.com/cli/skills) | `~/.augment/skills`<br>`~/.claude/skills`<br>`~/.agents/skills` | `.augment/skills`<br>`.claude/skills`<br>`.agents/skills` | auggie / 插件 |
| [Factory Droid](https://docs.factory.com/harness/skills) | `~/.factory/skills`<br>`~/.agents/skills`<br>`~/.agent/skills` | `.factory/skills`<br>`.agents/skills`<br>`.agent/skills` | droid |
| [Mistral Vibe](https://docs.mistral.ai/vibe/code/cli/skills) | `$VIBE_HOME/skills`<br>`~/.agents/skills` | `.vibe/skills`<br>`.agents/skills` | vibe |
| [Zed](https://zed.dev/docs/ai/skills) | `~/.agents/skills` | `.agents/skills` | zed / 应用 |

## 其他与国内产品

| Agent | 用户目录 | 项目目录 | 检测 |
| --- | --- | --- | --- |
| [Kiro](https://kiro.dev/docs/skills/) | `~/.kiro/skills` | `.kiro/skills` | kiro / 应用 |
| [TRAE 国际版](https://docs.trae.ai/ide/skills) | `~/.trae/skills` | `.trae/skills` | trae / 应用 |
| [TRAE 国内版](https://docs.trae.cn/work_skills) | `~/.trae-cn/skills` | `.trae/skills` | trae-cn / 应用 |
| [TRAE CLI](https://docs.trae.cn/cli_tools-and-extensions) | `~/.traecli/skills`<br>`~/.trae-cn/skills` | `.traecli/skills`<br>`.trae/skills` | traecli |
| [Qoder](https://docs.qoder.com/cli/Skills) | `~/.qoder/skills` | `.qoder/skills` | qoder / qodercli / 应用 |
| [CodeBuddy](https://www.codebuddy.cn/docs/cli/skills) | `~/.codebuddy/skills` | `.codebuddy/skills` | codebuddy / 应用 |
| [Kimi Code CLI](https://moonshotai.github.io/kimi-code/en/customization/skills) | `$KIMI_CODE_HOME/skills`<br>`~/.agents/skills` | `.kimi-code/skills`<br>`.agents/skills` | kimi |
| [Kimi CLI（旧版 Python）](https://github.com/MoonshotAI/kimi-cli/blob/main/docs/en/customization/skills.md) | `~/.kimi/skills`<br>`~/.config/agents/skills`<br>`~/.agents/skills`<br>`~/.claude/skills`<br>`~/.codex/skills` | `.kimi/skills`<br>`.agents/skills`<br>`.claude/skills`<br>`.codex/skills` | kimi |
| [Junie](https://junie.jetbrains.com/docs/agent-skills.html) | `~/.junie/skills`<br>`~/.agents/skills` | `.junie/skills`<br>`.agents/skills` | junie |
| [Zencoder / Zenflow](https://docs.zencoder.ai/features/skills) | `~/.agents/skills`<br>`~/.zencoder/skills` | `.agents/skills`<br>`.claude/skills`<br>`.zencoder/skills` | 应用 / 插件 |
| [OpenClaw](https://docs.openclaw.ai/tools/skills) | `~/.openclaw/skills`<br>`~/.agents/skills` | `skills`<br>`.agents/skills` | openclaw |
| [Hermes Agent](https://hermesagent.com/docs/user-guide/features/skills/) | `$HERMES_HOME/skills` | `.hermes/skills`<br>`.agents/skills` | hermes |
| [ZCode](https://zcode.z.ai/en/docs/skill) | `~/.zcode/skills` | `.zcode/skills`<br>`.agents/skills` | 应用 |
| [WorkBuddy](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/FAQ) | — | — | 手动 |
| [Roo Code（兼容）](https://github.com/RooCodeInc/Roo-Code) | `~/.roo/skills` | `.roo/skills` | 插件 |
| [Qoder CN](https://docs.qoder.cn/user-guide/skills) | `~/.qoder-cn/skills` | `.qoder/skills`<br>`.agents/skills` | 配置目录 |
| [通义灵码 Lingma](https://help.aliyun.com/zh/lingma/guide-for-using-skills) | `~/.lingma/skills` | `.lingma/skills` | 配置目录 |
| [WorkBuddy 本地](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/FAQ) | `~/.workbuddy/skills` | `.workbuddy/skills` | 应用 |

## 兼容目录 · Vercel Skills

| Agent | 用户目录 | 项目目录 | 检测 |
| --- | --- | --- | --- |
| AiderDesk | `~/.aider-desk/skills` | `.aider-desk/skills` | 配置目录 |
| AstrBot | `~/.astrbot/data/skills` | `data/skills` | 配置目录 |
| Autohand Code CLI | `~/.autohand/skills` | `.autohand/skills` | 配置目录 |
| IBM Bob | `~/.bob/skills` | `.bob/skills` | 配置目录 |
| CodeArts Agent | `~/.codeartsdoer/skills` | `.codeartsdoer/skills` | 配置目录 |
| Codemaker | `~/.codemaker/skills` | `.codemaker/skills` | 配置目录 |
| Code Studio | `~/.codestudio/skills` | `.codestudio/skills` | 配置目录 |
| Command Code | `~/.commandcode/skills` | `.commandcode/skills` | 配置目录 |
| Continue | `~/.continue/skills` | `.continue/skills` | 配置目录 |
| Cortex Code | `~/.snowflake/cortex/skills` | `.cortex/skills` | 配置目录 |
| Crush | `~/.config/crush/skills` | `.crush/skills` | 配置目录 |
| Deep Agents | `~/.deepagents/agent/skills` | `.agents/skills` | 配置目录 |
| Dexto | `~/.agents/skills` | `.agents/skills` | 配置目录 |
| Firebender | `~/.firebender/skills` | `.agents/skills` | 配置目录 |
| ForgeCode | `~/.forge/skills` | `.forge/skills` | 配置目录 |
| fx | `~/.agents/skills` | `.agents/skills` | 配置目录 |
| inference.sh | `~/.inferencesh/skills` | `.inferencesh/skills` | 配置目录 |
| Jazz | `~/.jazz/skills` | `.jazz/skills` | 配置目录 |
| iFlow CLI | `~/.iflow/skills` | `.iflow/skills` | 配置目录 |
| Kimchi | `~/.config/kimchi/harness/skills` | `.kimchi/skills` | 配置目录 |
| Kode | `~/.kode/skills` | `.kode/skills` | 配置目录 |
| Loaf | `~/.agents/skills` | `.agents/skills` | 配置目录 |
| MCPJam | `~/.mcpjam/skills` | `.mcpjam/skills` | 配置目录 |
| Moxby | `~/.moxby/skills` | `.moxby/skills` | 配置目录 |
| Mux | `~/.mux/skills` | `.mux/skills` | 配置目录 |
| Ona | `~/.ona/skills` | `.ona/skills` | 配置目录 |
| Posit Assistant | `~/.posit/assistant/skills` | `.posit/assistant/skills` | 配置目录 |
| Replit | `$XDG_CONFIG_HOME/agents/skills` | `.agents/skills` | 手动 |
| Reasonix | `~/.reasonix/skills`<br>Windows<br>`$APPDATA/reasonix/skills` | `.reasonix/skills` | 配置目录 |
| Rovo Dev | `~/.rovodev/skills` | `.rovodev/skills` | 配置目录 |
| Sarvam Code | `~/.agents/skills` | `.agents/skills` | 配置目录 |
| Tabnine CLI | `~/.tabnine/agent/skills` | `.tabnine/agent/skills` | 配置目录 |
| Terramind | `~/.terramind/skills` | `.terramind/skills` | 配置目录 |
| Tinycloud | `~/.tinycloud/skills` | `.tinycloud/skills` | 配置目录 |
| Neovate | `~/.neovate/skills` | `.neovate/skills` | 配置目录 |
| Pochi | `~/.pochi/skills` | `.pochi/skills` | 配置目录 |
| AdaL | `~/.adal/skills` | `.adal/skills` | 配置目录 |

[目录配置](../src/agent-catalog.json) · [安装检测映射](../src/agent-installations.json) · [反馈目录问题](https://github.com/LioraRndr/SkillAnvil/issues/new/choose)
