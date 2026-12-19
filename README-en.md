# dsh-deliverables

A deliverable **Skill Pack** (skill-only plugin) for DeepSeek Harness. It registers two skills, `fin-deliver` and `research-deliver`, plus the `/deliver` command, to turn the output of existing tools/reports into editable, traceable, deliverable XLSX/Word/PDF, HTML or PPT. It adds no tools, storage, network access or model calls.

> **Unofficial plugin**: community-maintained, not affiliated with or endorsed by DeepSeek; not reviewed, certified or security-audited by DeepSeek.
> 中文: [README.md](README.md)

Last verified: 2026-12-19 · DeepSeek Harness `0.3.0-rc.4` (`dsh --version`) · Node `v24.22.3`.

## Install (npm)

Version 0.1.2 is available on npm:

```sh
dsh plugin --profile <name> add dsh-deliverables@0.1.2
```

Alternatively, download `dsh-deliverables-0.1.2.tgz` from the [latest Release](https://github.com/PerryLink/dsh-deliverables/releases/latest) and install it offline:

```sh
dsh plugin --profile <name> add ./dsh-deliverables-0.1.2.tgz
```

Real Office files require the official `office` skill (`document_convert`, `document_recalculate`, `document_render`, `present`). Without it the skills can only produce Markdown/CSV and will explicitly say no Office file was generated. Install the input packages you need, such as `dsh-fin-statement`, `dsh-finops-suite`, `dsh-research-report`, `dsh-industry-research` and `dsh-fund-research`.

## 3–5 minute quick start

1. Install this package and confirm the current session can use the official `office` skill; install the input tools for the material you want to deliver.
2. Start the profile (for example `dsh web`) and open a new session under the **Standard** preset.
3. Type `/deliver`, then state the file and format. For example, ask `research-deliver` to turn `samples/report-input.md` into HTML/Word, or `fin-deliver` to turn `samples/workpaper-input.json` into a month-end workpaper.
4. Expected behavior: `research-deliver` preserves `verified`/`unverified`/`unreviewed` states, the citation appendix and gaps; `fin-deliver` keeps a source/hash/location for every number; no fabricated numbers, citations or conclusions.
5. If `office` or an input tool is missing, the skill says “not run” or “no Office file generated” instead of faking a deliverable.
6. `samples/out/demo.xlsx`, `demo.pptx` and `demo.html` are demo files generated beforehand from the repository's synthetic samples. They are not customer data and not DSH screenshots. See [samples/README.md](samples/README.md) for samples and acceptance steps.

## What it does

- `fin-deliver`: finance month-end workpapers (XLSX), Word memos and PDF; each number carries source/hash/location; raw tool outputs are kept.
- `research-deliver`: HTML one-pagers, Word and PPT for research/industry/fund reports; preserves `verified` / `mismatch` / `not_found` / `unreviewed` / `retracted` states and “not checked” items.
- Uses the official `office` tools for conversion, recalculation, rendering and `present`; no separate renderer or PPT engine.

## Security, permissions and data

- **Skill-only**: registers two skills and the `/deliver` command; adds no tools, storage, background jobs, network requests or model calls.
- **Permissions**: calls only installed `office` and input tools; the scope for file reads/writes, conversion and rendering is set by the host tools and your authorization.
- **Data**: the package itself reads/writes no business files and sends no data anywhere; raw statements/line items do not go into deliverables, which use only necessary fields, summaries and redacted samples. Generated files are written to the workspace by host tools.
- **Telemetry**: none. No analytics, crash reporting or external endpoints.

## Boundaries

- No fabricated numbers, citations or conclusions; do not hide unverified items; never turn `unverified` into `verified`.
- No audit/assurance conclusions, tax conclusions, ethics or funding conclusions; do not replace the author, finance or IRB/funder.
- Keep originals editable; do not overwrite or delete source files; validate format, placeholders, sources and opening before delivery.
- Images from `document_render` may not show in the Web UI; verify via PDF or the actual file.

## Compatibility and verification

- `engines.node`: `^22.19.0 || >=24.0.0`; `engines.dsh`: covers `0.2.x` through `<0.4.0-0`. Verified with DeepSeek Harness `0.3.0-rc.4` and Node `v24.22.3`; as of 2026-12-19 `0.3.0` final had not been released, so no claim is made for `0.3.0` final.
- 2026-12-19: `npm test` **11/11 passed** (skill loading, frontmatter edges, command registration/fallback, package metadata).
- 2026-12-19: installed this package's tarball into a temporary `DSH_HOME` profile and confirmed its plugin row in `--dump-config`; all five workbench packages install this way.
- No deliverables were generated and accepted for a real customer project; `samples/out/` contains demo files generated from synthetic samples, not customer cases or audit/investment opinions.

## License

Apache-2.0
