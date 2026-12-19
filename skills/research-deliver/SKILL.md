---
name: research-deliver
description: 研究交付物：把密封研究报告、行业/基金报告、claim 账本或论文预检结果转成 HTML 一页纸、Word、PPT，并保留核验状态与引用附录。
whenToUse: 用户需要研究报告、行业报告、投资 memo、论文预检/回复信、HTML 摘要或演示稿时。
---

# 研究交付物

## 前置

- 已安装官方 `office`（`document_convert`、`document_recalculate`、`document_render`、`present`）。
- 输入来自 `research_report`、`industry_report`、`fund_research`、`manuscript_check`、`claim_check` 等的密封产物或明确结果。
- 没有输入或工具未安装时，先说明缺口/写“未运行”；不生成“看似完整”的空报告。

## 原则

- 保留状态：`verified` / `mismatch` / `not_found` / `unreviewed` / `retracted` / `not-checked`；不得隐藏未核实项。
- 每个数字/结论带来源、日期或证据 id；引用附录不省略。
- 先 HTML 一页纸，再按需 Word；PPT 仅用户明确要求时做（8–12 页），不默认生成。
- 不编造引用、不补造数据、不把基金/行业报告变成投资建议。
- 不重造设计/渲染器；`answer-me-with-html`、`cheso-design` 只可作为可选视觉工具。
- 不可将 `document_render` 的图未显示误当成渲染失败；验收看 PDF/实际文件。

## 步骤

1. **识别输入**：报告/claim 状态、证据附录、未检查项、可公开/不可公开内容。
2. **HTML 一页纸**：结论、关键证据、主要图表/表格、缺口、免责声明、引用附录。
3. **Word（可选）**：保留章节与引用；投资/行业报告标明非投资建议；论文类保留预检/回复覆盖状态。
4. **PPT（可选，仅要求时）**：8–12 页，封面/问题/方法/证据/结论/缺口/附录；不编造图表；每页注明数据来源。
5. **生成与校验**：`document_convert` → `document_recalculate`（若含公式）→ `document_render` 抽查 → 打开检查 → `present`。
6. **输出清单**：文件路径、输入报告/哈希、核验状态、未检查/未生成项。

## 禁止

- 不把 `unreviewed` 写成 `verified`；不隐藏 `retracted` / `mismatch`。
- 不生成投资建议、审计/伦理/资助结论；不代替作者/机构签核。
- 不凭空补引用、数据、案例或图。
