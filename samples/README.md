# Deliverables samples

这些是**合成样例**，不是客户数据，也不构成审计/投资意见。

- `report-input.md`：带 `verified` / `unverified` / `unreviewed` 状态的样例报告；用于验收 `research-deliver` 是否保留状态与缺口。
- `workpaper-input.json`：样例月结工作底稿数据；用于验收 `fin-deliver` 的 XLSX/Word 输出。
- `out/demo.xlsx`、`out/demo.pptx`、`out/demo.html`：已用合成样例生成的演示交付物；`scripts/e2e.mjs` 只检查它们存在并运行包测试，不重新生成。

## 最小验收

1. 在 Standard 预设/已安装官方 `office` 的环境中，要求助手用 `research-deliver` 处理 `report-input.md`。
2. 期望：生成 HTML/Word；保留 `unverified`/`unreviewed` 状态、引用附录、缺口；不把未核实改成已核实。
3. 用 `fin-deliver` 处理 `workpaper-input.json`：生成 XLSX/Word/PDF；每个数字可定位到来源/哈希；不新增审计意见。
4. 缺 `office` 或工具时，skill 写“未运行”；不伪造文件。

也可以先输入 `/deliver`，再给出要处理的文件与格式。

## 自动化

`node scripts/e2e.mjs`：安装本包到临时 `DSH_HOME`、运行 `npm test`、检查样例交付物存在；不生成文件，也不需要 Python 的 openpyxl / python-pptx。
