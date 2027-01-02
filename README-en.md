# dsh-deliverables

[简体中文](README.md) | **English** | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

Skill-only deliverable pack for **DeepSeek Harness (DSH 0.3/0.4.x)**: registers `fin-deliver`, `research-deliver`, and the `/deliver` command to orchestrate official host `office` capabilities and turn existing financial workpapers or research reports into source-traceable, editable XLSX, Word, PDF, HTML, and PPT deliverables.

## Installation

```bash
dsh plugin --profile <profile> add dsh-deliverables
```

- **Compatibility**: DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` default PTC mode), Node.js `^24.22.3 || >=26.13.1`, zero runtime dependencies.
- **Host `office` Dependency**: Skill-only plugin installed via CLI (`not-bundle` in Desktop GUI lists is expected); generating XLSX / Word / PDF / PPT requires host `office` capabilities, otherwise it falls back cleanly to Markdown / CSV.

## Skills & Commands

This is a skill-only pack (no standalone Web UI, no extra tools) registering 2 skills and 1 command:

| Component | Name | Purpose |
| --- | --- | --- |
| Skill | `fin-deliver` | Packages financial workpapers and reconciliation outputs into editable XLSX / Word / PDF with source traces and hashes. |
| Skill | `research-deliver` | Packages research reports into HTML / Word / PPT while strictly preserving `verified` / `mismatch` / `not_found` / `unreviewed` / `retracted` statuses and citations. |
| Command | `/deliver` | Starts deliverable formatting and pre-delivery placeholder/citation checks inside `Standard` sessions. |

## Typical Workflow

1. **Research Deliverables**: Run `/deliver` in a `Standard` session to package `samples/report-input.md` into an editable Word report or PPT with citation appendices.
2. **Financial Workpapers**: Turn `samples/workpaper-input.json` into a monthly close XLSX workbook with formula recalculation and source columns.
3. **Graceful Fallback**: When host `office` is disabled, outputs structured Markdown / CSV with an explicit notice.

## Configuration

Mounted via `cordis.patch.yml` with no extra plugin configuration keys required. See [docs/configuration.md](docs/configuration.md) for skill boundaries and synthetic samples.

## Security & Privacy

- **Skill-Only & Zero Outbound Traffic**: Adds no tools, background jobs, local storage, network requests, telemetry, or extra LLM calls; all file I/O runs under host permissions.
- **Integrity Boundaries**: Never fabricates numbers or citations, never upgrades `unverified` to `verified`, never overwrites source files, and never replaces professional financial or audit sign-off.

## Documentation & License

- Chinese Market Listing: [docs/MARKET-zh.md](docs/MARKET-zh.md) · English Market Listing: [docs/MARKET-en.md](docs/MARKET-en.md)
- Configuration & Samples: [docs/configuration.md](docs/configuration.md) · Screenshot Storyboard: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- License: Apache-2.0 (see [LICENSE](LICENSE))
