# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

## [1.0.2] - 2026-12-18

Compatibility pass for DSH `0.2.2-rc.5` (DSH NEXT `2.0.24-next`).

### Fixed

- **Output directory and launch log now follow the session's effective working
  directory.** DSH 0.2.1 moved the current directory into the `workingDirectory`
  service (`ctx.workingDirectory.get(session)`) and made `session.header.cwd` the
  immutable original project directory. A new `lib/session-cwd.js` prefers the
  service and falls back to `session.header.cwd` on older hosts, so after the
  model runs `working_directory({ cd })` the generated images land in the new
  directory instead of the original project.

### Changed

- `scripts/check-dsh.mjs` supports the new ASAR install layout
  (`resources/app.asar`): plain Node cannot read inside the archive, so when it
  detects an ASAR install it re-executes itself through `DSH_NODE_EXECUTABLE`
  (default `DSH NEXT.exe`) with `ELECTRON_RUN_AS_NODE=1`. It also reads
  `DSH_INSTALL_DIR` directly.
- `scripts/smoke.mjs` skips the direct host-schema import when the installed DSH
  is packed in `app.asar` (the same check lives in `npm run test:dsh`) and adds
  regression checks for the working-directory resolution.

### Verified against DSH 0.2.2-rc.5

Checked against the installed 0.2.2-rc.5 packages and the bundled upgrade guides;
no tool/schema API change was needed: `tools.register(definition, options)` with
`output { schema, render }`, `systemPrompt.section()`, `attachments.saveImage` →
`ImageAttachmentRef`, the `{ type: 'image', attachment }` content block,
`configEditor.edit(entry, change)`, Cordis 4.1 `on/effect/inject/get` and the
Loader 1.1 `cordis.patch.yml` rows keep their contracts. All three tool
definitions pass the 0.2.2-rc.5 schema-subset validator. Upgrade guides reviewed
and applied/skipped with reasons: `plugin-engines-dsh`, `conditional-tools`,
`working-directory` (applied), `attachment-read-access` (plugin already passes
the complete reference), `attachment-error-codes` (no error-code branching),
`cordis-loader-entry-trees` (patch files unchanged), `webserver-index-peer` (no
index rendering).

## [1.0.1] - 2026-11-09

Compatibility pass for the DSH 0.2.1 / 0.2.2 line (upstream latest: `0.2.2-rc.1`).

### Changed

- `engines.dsh` is now `>=0.2.0-rc.2 <0.3.0-0` (was `>=0.2.0-rc.1`). DSH 0.2.1 started
  preferring `engines.dsh` when deciding whether a third-party plugin is compatible, so the
  range is now the tested floor and an explicit `<0.3.0-0` ceiling.
- README documents that DSH itself requires Node `>=24.9` from 0.2.2 on, while this plugin's
  own code still only needs Node 20 built-ins.

### Added

- `scripts/check-dsh.mjs` (`npm run test:dsh`): validates every model-facing tool against the
  **installed Host's own** `@deepseek-ai/dsh-tools` schema contract and checks that `engines.dsh`
  covers the running DSH version. Read-only, no install, skips cleanly on machines without DSH.

### Verified against DSH 0.2.2-rc.1

Checked against the packages published for `0.2.2-rc.1`; no API change was needed:

- `tools.register(definition, options)` still requires `output: { schema, render }` and returns the
  same disposer; all three tool definitions pass the 0.2.2 schema-subset validator
  (`assertSupportedJsonSchema` / `assertObjectJsonSchema`).
- `ctx.systemPrompt.section({ name, order, text })`, `ctx.effect(fn, label)`, `ctx.get(name)` and
  `ctx.on(name, listener, { prepend })` (Cordis 4.1.0) keep their signatures.
- `attachments.saveImage()` → `ImageAttachmentRef` and the `{ type: 'image', attachment }` content
  block are unchanged, so generated pictures still attach to the conversation.
- `configEditor.entries()` / `edit(entry, (current, inherited) => …)` — used to persist a discovered
  install directory — is unchanged.
- `cordis.patch.yml` rows (`insert`, `config`, `disabled`) are still the supported loader patch
  format under Loader 1.1.0 / Include 1.1.0.

## [1.0.0] - 2026-10-26

First release: local ComfyUI discovery, detached auto-start, text-to-image with checkpoint/LoRA
selection, workspace output plus chat attachments, and three model-facing tools
(`comfyui_status`, `comfyui_start`, `comfyui_generate`). Listed in
[awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin).
