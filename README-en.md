# dsh-deliverables

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) | English

**Skill-only deliverable pack for DeepSeek Harness: registers `fin-deliver`, `research-deliver`, and `/deliver` to turn existing workpapers and research findings into editable, source-traceable XLSX, Word, PDF, HTML, and PPT files.**

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · Apache-2.0 · Zero runtime dependencies
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm total downloads: **749** (2026-12-19 to 2026-12-21, [official API](https://api.npmjs.org/downloads/point/2026-12-19:2026-12-21/dsh-deliverables); raw npm count incl. CI/mirrors/bots)
<!-- /automd:npm-downloads -->

## Overview

`dsh-deliverables` is a skill-only bundle that registers two skills (`fin-deliver` and `research-deliver`) and the `/deliver` command without adding new tools, storage, network calls, or model invocations. It orchestrates DeepSeek Harness's official `office` capabilities (`document_convert`, `document_recalculate`, `document_render`, `present`) alongside upstream finance and research plugins to produce editable, verifiable deliverables.

## Quick Start

1. Install the plugin:

```sh
dsh plugin --profile <profile> add dsh-deliverables
```

2. Verify registration and open a session in the **Standard** preset:

```sh
# macOS / Linux
dsh --profile <profile> --dump-config | grep dsh-deliverables
# Windows PowerShell
dsh --profile <profile> --dump-config | Select-String dsh-deliverables
```

3. Run `/deliver` and specify your input file and desired format (for example: *"Use `/deliver` to turn `samples/report-input.md` into an editable Word report"* or *"organize `samples/workpaper-input.json` into a monthly-close XLSX"*). To uninstall, run `dsh plugin --profile <profile> remove dsh-deliverables`.

> **Before you start**: This is a **skill-only plugin (CLI-installed; showing `not-bundle` in Desktop GUI is expected)**. Generating XLSX, Word, PDF, or PPT requires the host's official `office` capability; otherwise it degrades cleanly to Markdown/CSV.

## Core Capabilities

- **`fin-deliver` skill**: Packages financial close workpapers (XLSX), Word memos, and PDFs with source/hash/location traceability on every figure while preserving original tool outputs.
- **`research-deliver` skill**: Packages research, industry, and fund reports into HTML one-pagers, Word docs, and PPT decks while preserving `verified` / `mismatch` / `not_found` / `unreviewed` / `retracted` statuses and unchecked gaps.
- **`/deliver` command**: Launches the deliverable workflow and pre-delivery quality checks inside Standard sessions.
- **Official `office` delegation**: Uses the host's built-in `office` tools for conversion, recalculation, rendering, and presentation with zero custom Office engines.

## How It Works

The bundle registers both skills and `/deliver` via `cordis.patch.yml`. When invoked, the skill guides the agent to gather verified upstream outputs, enforce source traceability and status preservation, and invoke the host's `office` tools to generate deliverables. If `office` is unavailable, it degrades cleanly to Markdown/CSV and explicitly states that no Office file was produced.

## Commands, Tools & UI

| Component | Name | Purpose |
|---|---|---|
| Skill | `fin-deliver` | Turns finance workpapers into editable XLSX, Word memos, or PDFs |
| Skill | `research-deliver` | Turns research findings into HTML, Word, or PPT with intact verification statuses |
| Command | `/deliver` | Starts the deliverable packaging workflow in Standard sessions |

## Configuration

No Cordis config keys are required. See [docs/configuration.md](docs/configuration.md) for host capability requirements and upstream plugin pairings.

```yaml
- insert:
    - id: dsh-deliverables
      name: dsh-deliverables
```

## Security Boundaries, Permissions & Known Limitations

- **Skill-only, zero telemetry**: Registers no tools, storage, background jobs, network calls, or extra LLM calls; all file I/O runs through host tools under your approval.
- **Integrity rules**: Never fabricates numbers, citations, or conclusions; never upgrades `unverified` items to `verified`; never overwrites source files; keeps raw transaction dumps out of deliverables in favor of summaries and redacted samples.
- **Official `office` dependency**: Generating real XLSX/DOCX/PDF/PPTX files requires the host `office` capability; inspect generated PDFs/files directly if `document_render` previews do not appear in Web UI.
- **Professional disclaimer**: Does not issue audit, assurance, tax, ethics, or investment opinions.

## Compatibility

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0`
- **Node.js**: `>=24.9.0 <25 || >=26.13.1` (zero runtime dependencies)

## Extensions & Advanced Usage

Review `samples/README.md` for pre-generated synthetic demonstration files (`samples/out/demo.xlsx`, `demo.pptx`, `demo.html`) and run `npm test` or `npm run e2e` to verify skill loading and command registration.

## FAQ

- **What happens if the host does not have the `office` capability enabled?**
  The skills output Markdown/CSV instead and clearly note that no Office files were generated.
- **Which upstream plugins pair best with `dsh-deliverables`?**
  Pair `fin-deliver` with `dsh-fin-statement` and `dsh-finops-suite`, and pair `research-deliver` with `dsh-research-report`, `dsh-industry-research`, and `dsh-fund-research`.
- **Will `/deliver` overwrite my source files?**
  No. Source files remain untouched; generated files are written to new workspace paths via host tools.

## Ecosystem & Interoperability

Serves as the shared deliverable layer for PerryLink's finance and research plugins (`dsh-fin-statement`, `dsh-finops-suite`, `dsh-research-report`, `dsh-industry-research`, `dsh-fund-research`). See the full 99-plugin catalog in [docs/family.md](docs/family.md).

## Development & License

- Local verification: `npm test` (`node --test test/*.test.mjs`)
- License: Apache-2.0 (see [LICENSE](LICENSE))

<!-- automd:footer -->
© PerryLink · Apache-2.0 · [GitHub](https://github.com/PerryLink/dsh-deliverables)
<!-- /automd:footer -->
