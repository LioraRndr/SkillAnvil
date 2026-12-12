# Contributing to SkillAnvil

Issues and pull requests are welcome in English or Chinese. Please use sample files and redact personal paths, tokens, and private skill text.

## Suggest an agent

Check the [directory](docs/agents.md) and [open an agent request](https://github.com/LioraRndr/SkillAnvil/issues/new?template=agent.yml). Include the operating system, client version, user and project paths, and a link to the vendor's documentation or source.

For an implementation, pair an entry in `src/agent-catalog.json` with one in `src/agent-installations.json`. Keep new entries disabled by default. The first root receives sync writes. A shared directory alone cannot prove that an app is installed. Add a regression test for the new behavior and update the directory table. Document any icon source in `public/third-party-notices.txt`.

## Run the desktop checks

Follow the [development instructions](README.md#development) to install dependencies. Run these from the repository root.

```sh
pnpm typecheck
pnpm build
cargo fmt --manifest-path src-tauri/Cargo.toml -- --check
cargo test --manifest-path src-tauri/Cargo.toml
cargo check --manifest-path src-tauri/Cargo.toml
git diff --check
```

For changes under `landing/`, run `node --test landing/build-support.test.mjs` and `node landing/build-worker.mjs`. Keep generated files out of the pull request.

## Review a first run

Use a disposable profile and sample skills. Check an empty library and a populated one at 1024 × 720 or larger. Test both themes. Confirm that search focuses the input, the Agent action reaches detection without enabling anything, and the shortcut action shows the saved binding without recording a new one. Dismiss the guide, relaunch, then reopen it with the sidebar help button.
