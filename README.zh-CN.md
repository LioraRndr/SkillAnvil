<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/wordmark-dark.png">
    <img src="docs/media/wordmark.png" width="316" alt="SkillAnvil">
  </picture>
</p>

<p align="center">
  <strong>忘了 Skill 叫什么？记得它能做什么就够了。</strong><br>
  在一个窗口搜索、编辑和同步 Claude Code、Codex、Gemini CLI 等工具的本地 Skill。
</p>

<p align="center">
  <a href="https://github.com/LioraRndr/SkillAnvil/releases/latest"><strong>下载桌面版 ↓</strong></a>　·　
  <a href="#快速上手">快速上手</a>　·　
  <a href="docs/agents.md">Agent 目录</a>　·　
  <a href="README.md">English</a>
</p>

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/media/library.png">
  <img src="docs/media/find-and-sync.webp" width="100%" alt="搜索动效，找到 motion-kit，从 Claude Code 同步到 Codex 和 Gemini CLI。">
</picture>

Windows · macOS · Linux　 /　 MIT 开源　 /　 Tauri 2 + Rust

## 快速上手

1. **找到已安装的 Skill。** 打开「设置 → Agent 目录」，检测本机已安装的 Agent，选择常用的几项并启用。项目里的 Skill 也可以通过绝对路径添加。
2. **搜你记得的词。** 按 <kbd>Ctrl</kbd> + <kbd>K</kbd> 搜名称或描述。例如输入「动效」就能找到示例中的 `motion-kit`，还可以点左侧标签缩小范围。
3. **换个 Agent 继续用。** 点卡片上的「同步」，对比各端副本，再勾选目标并确认。每个 Agent 的第一条目录是同步目标，写入共享目录会影响读取它的其他工具。

在其他应用里按 **Ctrl + Shift + K** 即可从托盘唤起 SkillAnvil。macOS 使用 **⌘ + Shift + K**，可在设置里修改。

## 看清一个 Skill 包含什么

一边读写 `SKILL.md`，一边查看文件树里的示例和脚本。需要回看改动时，可以比较和恢复历史快照，也可以查找可能的上游仓库。

![浅色界面中的 Markdown 编辑器、文件树和跨 Agent 同步状态](docs/media/editor.png)

演示使用产品前端、示例 Skill 和模拟的本地操作。[目录清单](docs/agents.md)对应当前源码，安装包所含功能见[正式版说明](https://github.com/LioraRndr/SkillAnvil/releases/latest)。

## 安装

[下载最新正式版](https://github.com/LioraRndr/SkillAnvil/releases/latest)，使用同页的 `SHA256SUMS.txt` 校验文件。Windows 安装包未签名，macOS 安装包未签名、未公证。如系统提示风险，请先核对来源和校验值。

| 系统 | 选择安装包 |
| --- | --- |
| macOS · Apple 芯片和 Intel | 打开通用版 `.dmg`，将 SkillAnvil 拖入「应用程序」。 |
| Windows · x64 | 双击 `x64-setup.exe`，也可以使用 `.msi`。 |
| Linux · x86_64 | 选择 `.AppImage`、Debian 的 `.deb` 或 RPM 的 `.rpm`。 |

## 隐私与网络

搜索、编辑在本机进行。扫描含有私有内容的 Skill 前，请了解以下联网行为。

- **更新检查**会在启动时或手动检查时访问 GitHub Releases。
- **来源溯源**可在扫描后自动执行，向公开的 skills.sh 注册表发送 Skill 名称，并可能从 GitHub 下载候选文件在本地比对。可在设置里限定查询的 Agent。
- **云端 AI 自动打标**需要用户同意，曾开启仅名称打标的用户也要重新确认。经 `classify.sakisaki.top` 将待处理的 Skill 名称、界面简介（最多 600 字，缺少简介时取正文首段）发送至 AIHubMix 的 Jev 模型（`aihubmix.com` 或 `api.inferera.com`）。敏感片段仅尽力遮盖，请先检查内容。服务可见连接 IP 和每日随机限流标识。SkillAnvil 只用内容打标，分类代理不记录内容、不用于训练。第三方处理详见 [AIHubMix 隐私政策](https://aihubmix.com/legal/privacy)。旧自动结果会重新判断一次，保留手动操作。没有合适分类的项目归入「其他 → 未知」。可在「设置 → 标签」关闭或重试。
- **翻译**会把所选文本发送至你配置的模型接口。包括 API 密钥在内的设置存放在本地未加密的 SQLite 数据库中。

## 技术栈

- Tauri 2.x + Rust 后端
- React + TypeScript + Vite 前端
- 通过 `rusqlite` 使用 SQLite
- 通过 `ink-mde` 编辑 Markdown

## 开发

安装 JavaScript 依赖：

```sh
pnpm install
```

运行前端检查：

```sh
pnpm typecheck
pnpm build
```

在准备好对应操作系统的原生工具链后，运行桌面应用：

```sh
pnpm dev
```

在 macOS 和 Linux 上，`pnpm dev` 会直接运行 `pnpm tauri dev`，并在 `~/.cargo/bin` 目录存在时自动将其加入 `PATH`。

在 Windows 上，`pnpm dev` 会委托给 `scripts\dev.cmd`，它会自动加载 Visual Studio Build Tools，并把 Rustup 的 Cargo 目录加入 `PATH`。

运行完整的本地检查（typecheck、前端构建、`cargo fmt --check`、`cargo check`）：

```sh
pnpm check:desktop
```

## macOS 原生工具链

安装：

- Xcode 命令行工具：`xcode-select --install`
- 通过 Rustup 安装 Rust
- pnpm，或通过 Corepack 启用

然后运行：

```sh
pnpm install
pnpm dev
```

构建 macOS 应用包：

```sh
pnpm build:desktop
```

在正常的 macOS 桌面会话中构建可分发的 DMG：

```sh
pnpm build:desktop:dmg
```

## Windows 原生工具链

Rust 通过 Rustup 安装。Tauri 还需要来自 Visual Studio Build Tools 的 MSVC 链接器以及 C++ 工作负载。如果 `cargo check` 报告 `link.exe not found`，请安装：

- Visual Studio Build Tools 2022
- 工作负载：使用 C++ 的桌面开发
- Windows SDK

然后打开新终端，在 `src-tauri` 目录下运行：

```powershell
cargo check
```

## 编码规则

编辑已有文件前，先确认其当前编码。文件写入会尽可能保留原有编码；未知编码或检测到的乱码会被 Rust 文件 API 拒绝。

## 许可证

[MIT](LICENSE) © SkillAnvil contributors
