---
name: fin-deliver
description: 财务交付物：把已有月结底稿、对账结果、例外清单和证据转成可编辑的 XLSX/Word/PDF，并保证每个数字可追溯到来源。
whenToUse: 用户需要月结底稿、财务 memo、差异表、审计证据包或可交付的 Excel/Word/PDF 时。
---

# 财务交付物

## 前置

- 已安装官方 `office`（需要 `document_convert`、`document_recalculate`、`document_render`、`present`）。
- 已得到 `fin_statement_check`、`bankrec_export`、`ap_export`、`invoice_archive` 等工具的产物或明确的结果文件。
- 没有这些输入时，先说明缺什么；不要凭空编造底稿。

## 原则

- 原件保持可编辑；不覆盖/删除源文件。
- 每个数字至少能回到：源文件/哈希、sheet/cell 或工具输出、期间/口径。
- 结论引用已有检查结果；不新增未经验证的结论。
- 不写审计意见、鉴证结论或税务结论；不替客户签字。
- 不把完整原始流水/明细写入交付物；只放必要字段、汇总和脱敏样本。
- 没有 `office` 时，输出 Markdown/CSV 并明确“未生成 Office 文件”，不要伪造文件。

## 步骤

1. **收齐输入**：确认工具输出路径、哈希、期间、主体、币种、容差、例外清单和未运行项。
2. **底稿结构（XLSX）**：建议工作表：
   - `Cover`：主体/期间/范围/版本/日期/负责人。
   - `Sources`：来源文件、哈希、提供方、只读/导入方式。
   - `Reconciliation`：银行/总账匹配与未达；AP 三单与例外；发票去重。
   - `Exceptions`：例外类型、金额、来源、原因、人工结论。
   - `Evidence`：证据索引、哈希、工具/版本。
   - `Signoff`：财务人员复核/签字栏（留空，不代签）。
3. **Word/PDF memo**：范围、执行检查、关键差异、例外、缺口、证据、免责声明。保持简洁。
4. **生成与校验**：
   - 用 `document_convert` 转 PDF；
   - 用 `document_recalculate` 重算公式；
   - 用 `document_render` 抽查版面/关键页；
   - 打开 PDF 确认内容；`present` 交付原件与 PDF。
5. **输出清单**：交付文件路径、每个文件的用途、源哈希、未生成项。

## 禁止

- 不把 AI 估计值写成账面数字；不补造缺失行；不改写来源。
- 不自动记账/过账/报税/付款；不生成凭证草稿。
- 不出审计/鉴证/税务意见；不隐藏未检查项。
