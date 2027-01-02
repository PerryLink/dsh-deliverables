# dsh-deliverables 实拍截图分镜脚本（Screenshot Storyboard）

> **当前状态**：本插件为纯技能包（无独立 Web UI），11 语 README 暂不嵌入占位 `<img>`；待后续在本地 DSH 桌面端完成 `1440×900` 实拍截图后再回填。
> **建议落盘目录**：`C:\dshcap\dsh-deliverables\`

## 计划分镜（1440×900 PNG，脱敏演示数据）

| 序号 | 目标文件名 | 场景主题 | 展示要素 | 脱敏要求 |
| --- | --- | --- | --- | --- |
| 1 | `01-deliver-word.png` | `/deliver` 生成可编辑 Word 报告 | 使用仓库内置 `samples/report-input.md`，展示 `research-deliver` 保留核验状态与引用附录的 Word 输出过程 | 仅使用仓库内置脱敏样例 |
| 2 | `02-fin-deliver-xlsx.png` | `fin-deliver` 生成月结底稿 XLSX | 使用 `samples/workpaper-input.json`，展示公式重算与来源追溯列生成结果 | 仅使用合成示例数字 |
| 3 | `03-fallback-markdown.png` | 无 `office` 能力时的降级提示 | 展示宿主未启用 `office` 时清晰告知并降级输出 Markdown / CSV 的安全反馈 | 隐去本地用户名与绝对路径 |

## 实拍验收清单

1. 分辨率统一 `1440×900`，PNG 无裁切、无系统弹窗遮挡。
2. 确认所有示例文件均为脱敏合成数据后，再拷入 `docs/screenshots/` 并同步更新 11 语 README。
