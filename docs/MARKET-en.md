# Deliverables Market Listing (English)

## Positioning

`dsh-deliverables` is a skill-only deliverable pack for **DeepSeek Harness (DSH 0.3/0.4.x)**. It registers `fin-deliver`, `research-deliver`, and the `/deliver` command to turn existing financial workpapers, sealed reports, and research findings into editable, source-traceable XLSX, Word, PDF, HTML, and PPT deliverables.

## Core Capabilities

- **`fin-deliver` Financial Skill**: Packages monthly close workpapers (XLSX), Word memos, and PDFs while preserving source references, hashes, and original tool outputs.
- **`research-deliver` Research Skill**: Produces HTML one-pagers, Word reports, and PPT decks while strictly retaining `verified` / `mismatch` / `not_found` / `unreviewed` / `retracted` statuses and unchecked gaps.
- **`/deliver` Command**: Launches deliverable formatting and pre-delivery placeholder/citation checks inside `Standard` sessions.
- **Host `office` Orchestration**: Reuses official host `document_convert`, `document_recalculate`, `document_render`, and `present` capabilities with zero custom renderers—falling back gracefully to Markdown / CSV if `office` is disabled.

## Why Deliverables

- **Skill-Only & Zero Outbound Traffic**: Adds no tools, background jobs, local storage, network calls, or telemetry; all file operations go through host permissions.
- **Integrity Guardrails**: Never fabricates numbers or citations, never upgrades `unverified` to `verified`, never overwrites source files, and never replaces professional financial or audit sign-off.

## Install & Configuration

```bash
dsh plugin --profile <profile> add dsh-deliverables
```

No extra plugin configuration keys are required; see [configuration.md](configuration.md) for details.

## Compatibility & License

- **DSH**: `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` default PTC mode)
- **Node.js**: `^24.22.3 || >=26.13.1`
- **License**: Apache-2.0 (see [LICENSE](../LICENSE))
