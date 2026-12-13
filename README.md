<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/wordmark-dark.png">
    <img src="docs/media/wordmark.png" width="316" alt="SkillAnvil">
  </picture>
</p>

<p align="center">
  <strong>Find a skill by what it does, even if you forgot its name.</strong><br>
  Search, edit and sync skills across Claude Code, Codex, Gemini CLI and more.
</p>

<p align="center">
  <a href="https://github.com/LioraRndr/SkillAnvil/releases/latest"><strong>Download for desktop ↓</strong></a>　·　
  <a href="#quick-start">Quick start</a>　·　
  <a href="docs/agents.md">Agents</a>　·　
  <a href="README.zh-CN.md">简体中文</a>
</p>

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/media/library.png">
  <img src="docs/media/find-and-sync.webp" width="100%" alt="Search for motion, find motion-kit and sync it from Claude Code to Codex and Gemini CLI.">
</picture>

Windows · macOS · Linux　 /　 MIT　 /　 Built with Tauri 2 and Rust

## Quick start

1. **Scan your library.** Open Settings → Agent directories (设置 → Agent 目录). Detect installed agents and enable the ones you use. You can also add a project’s skill directory by its absolute path.
2. **Search by intent.** Press <kbd>Ctrl</kbd> + <kbd>K</kbd> and type a word from a description. In the demo, searching for “动效” (motion) finds `motion-kit`. Select a tag to narrow the list.
3. **Use it elsewhere.** Click **同步** on a card, compare the target copies, then confirm the destinations. The first configured directory for each agent is its sync target. Other tools may also read shared directories.

Bring the app back from the tray with **Ctrl + Shift + K** or **⌘ + Shift + K** on macOS. Change the shortcut in Settings.

## Open the whole skill

Read and edit `SKILL.md` alongside its examples and scripts. Compare edits with a snapshot, restore an earlier version or look up a possible upstream repository.

![SkillAnvil in light mode with the Markdown editor, file tree and sync status](docs/media/editor.png)

The desktop UI is in Chinese. The demo uses the app’s frontend with sample skills and simulated local operations. The [agent directory](docs/agents.md) describes the source tree. See the [release notes](https://github.com/LioraRndr/SkillAnvil/releases/latest) for features included in the current installer.

## Installation

[Download the latest release](https://github.com/LioraRndr/SkillAnvil/releases/latest) and check the file against `SHA256SUMS.txt`. Windows builds are unsigned. macOS builds are unsigned and not notarized. If your OS warns you, verify the source and checksum before proceeding.

| System | Choose |
| --- | --- |
| macOS · Apple silicon and Intel | Open the universal `.dmg` and drag SkillAnvil to Applications. |
| Windows · x64 | Run the `x64-setup.exe` installer or use the `.msi` package. |
| Linux · x86_64 | Choose the `.AppImage`, Debian `.deb` or RPM `.rpm` package. |

## Privacy & network

Local search and editing work on your machine. Review these network features before scanning private skills.

- **Updates** query GitHub Releases on startup or on demand.
- **Source lookup** can run automatically after scans. It sends skill names to the public skills.sh registry and may fetch candidate files from GitHub for local comparison. Settings can limit the lookup to one agent.
- **Cloud AI tagging** requires opt-in, including after upgrading from name-only tagging. SkillAnvil sends each eligible Skill name and up to 600 characters of its displayed description (the opening paragraph when metadata is missing) through `classify.sakisaki.top` to AIHubMix Jev via `aihubmix.com` or `api.inferera.com`. Check for sensitive information first. Masking is best effort. The proxy sees the IP and a random daily rate-limit ID, does not log the content, and does not train models on it. See [AIHubMix privacy policy](https://aihubmix.com/legal/privacy) for external processing. Old automatic results are reassessed once. Manual choices are preserved. The model can select Unknown if no category fits. Disable or retry under Settings → Tags.
- **Translation** sends the text you choose to your configured model endpoint. Settings, including its API key, are stored in an unencrypted local SQLite database.

## Stack

- Tauri 2.x + Rust backend
- React + TypeScript + Vite frontend
- SQLite via `rusqlite`
- Markdown editing via `ink-mde`

## Development

Install JavaScript dependencies:

```sh
pnpm install
```

Run frontend checks:

```sh
pnpm typecheck
pnpm build
```

Run the desktop app after the native toolchain for your OS is available:

```sh
pnpm dev
```

On macOS and Linux, `pnpm dev` runs `pnpm tauri dev` directly and automatically adds `~/.cargo/bin` to `PATH` when that directory exists.

On Windows, `pnpm dev` delegates to `scripts\dev.cmd`, which automatically loads Visual Studio Build Tools and adds Rustup's Cargo directory to `PATH`.

Run the full local check (typecheck, frontend build, `cargo fmt --check`, `cargo check`):

```sh
pnpm check:desktop
```

## macOS Native Toolchain

Install:

- Xcode Command Line Tools: `xcode-select --install`
- Rust through Rustup
- pnpm, or enable it through Corepack

Then run:

```sh
pnpm install
pnpm dev
```

Build the macOS app bundle with:

```sh
pnpm build:desktop
```

Build a distributable DMG from a normal macOS desktop session with:

```sh
pnpm build:desktop:dmg
```

## Windows Native Toolchain

Rust is installed through Rustup. Tauri also needs the MSVC linker from Visual Studio Build Tools with the C++ workload. If `cargo check` reports `link.exe not found`, install:

- Visual Studio Build Tools 2022
- Workload: Desktop development with C++
- Windows SDK

Then open a new terminal and run:

```powershell
cargo check
```

from `src-tauri`.

## Encoding Rule

Before editing an existing file, confirm its current encoding. File writes preserve the existing encoding when possible; unknown encodings or detected mojibake are rejected by the Rust file API.

## License

[MIT](LICENSE) © SkillAnvil contributors
