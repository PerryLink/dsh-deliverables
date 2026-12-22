# dsh-deliverables 配置、技能与交付规范参考

本文档汇总 `dsh-deliverables`（skill-only 插件）的挂载方式、两个注册技能与 `/deliver` 命令、宿主能力依赖与交付边界。

## 1. Cordis 挂载配置

`dsh-deliverables` 为纯技能包，无需额外 Config 键：

```yaml
- insert:
    - id: dsh-deliverables
      name: dsh-deliverables
```

## 2. 注册技能与命令

| 组件 | 名称 | 用途 |
|---|---|---|
| Skill | `fin-deliver` | 将财务月结底稿与核对结果整理为可编辑 XLSX、Word memo 或 PDF，每项数字保留来源/哈希/定位 |
| Skill | `research-deliver` | 将研究、行业与基金报告整理为 HTML 一页纸、Word 或 PPT，保留 `verified` / `mismatch` / `not_found` / `unreviewed` / `retracted` 状态与未检查项 |
| Command | `/deliver` | 在 **Standard** 预设会话中触发交付整理流程 |

## 3. 宿主依赖与推荐搭配

- **官方 `office` 能力**：生成真实 Office 文件需宿主启用 `document_convert`、`document_recalculate`、`document_render` 与 `present`；缺失时仅输出 Markdown/CSV 并明确声明未生成 Office 文件。
- **推荐上游输入插件**：`dsh-fin-statement`、`dsh-finops-suite`、`dsh-research-report`、`dsh-industry-research`、`dsh-fund-research`。
- **合成演示样例**：仓库 `samples/out/` 中的 `demo.xlsx`、`demo.pptx`、`demo.html` 均由合成输入预先生成，详见 `samples/README.md`。
