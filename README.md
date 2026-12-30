# dsh-deliverables

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

简体中文 | [English](README-en.md)

**面向 DeepSeek Harness 的交付物 Skill Pack（纯技能插件）：注册 `fin-deliver` 与 `research-deliver` 技能及 `/deliver` 命令，将已有底稿与研究报告整理为可编辑、可追溯的 XLSX / Word / PDF / HTML / PPT。**

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式） · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · Zero runtime dependencies
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**749**（2026-12-19 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-12-19:2026-12-21/dsh-deliverables)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->


### 装完后第一句试试

> 用 `/deliver` 把 `samples/report-input.md` 整理为可编辑 Word 报告，或把 `samples/workpaper-input.json` 整理为月结底稿 XLSX。

## 简介

`dsh-deliverables` 是纯技能型（skill-only）插件包：不新增工具、不建独立存储、不发起网络请求或模型调用，仅向 DeepSeek Harness 注册 `fin-deliver` 与 `research-deliver` 两个交付技能以及 `/deliver` 命令，编排宿主官方 `office` 能力（`document_convert`、`document_recalculate`、`document_render`、`present`）与上游财务/研究工具产出，生成来源可追溯、状态不篡改、保持可编辑的正式交付文件。

## 快速上手

1. 安装插件（推荐搭配宿主官方 `office` 能力及所需上游输入插件）：

```sh
dsh plugin --profile <profile> add dsh-deliverables
```

2. 验证插件已挂载，并在 **Standard** 预设下启动会话（如 `dsh web`）：

```sh
# macOS / Linux
dsh --profile <profile> --dump-config | grep dsh-deliverables
# Windows PowerShell
dsh --profile <profile> --dump-config | Select-String dsh-deliverables
```

3. 在会话中输入 `/deliver` 并指定输入文件与目标格式（例如：“用 `/deliver` 把 `samples/report-input.md` 整理为可编辑 Word 报告”或“把 `samples/workpaper-input.json` 整理为月结底稿 XLSX”）。卸载请执行 `dsh plugin --profile <profile> remove dsh-deliverables`。

> **使用前注意**：本包为**纯技能插件（CLI 安装，Desktop GUI 列表显示 `not-bundle` 属正常现象）**；生成 XLSX / Word / PDF / PPT 需宿主已启用官方 `office` 能力，否则会自动降级输出 Markdown / CSV。


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **`fin-deliver` 财务交付技能**：面向月结底稿（XLSX）、Word 备忘录与 PDF，确保每个关键数字保留来源、哈希与定位信息，并完整保留原始工具输出。
- **`research-deliver` 研究交付技能**：面向研究、行业与基金报告的 HTML 一页纸、Word 与 PPT，严格保留 `verified` / `mismatch` / `not_found` / `unreviewed` / `retracted` 状态、引用附录与“未检查项”。
- **`/deliver` 快捷命令**：在 Standard 会话中一键拉起交付物整理流程与交付前格式/占位符核查。
- **零自造渲染器**：完全复用宿主官方 `office` 工具链完成格式转换、公式重算、渲染与演示。

## 工作原理

安装后，插件通过 `cordis.patch.yml` 注册两个技能与 `/deliver` 命令。当用户触发交付任务时，技能引导 Agent 收集既有财务底稿或研究核验产物，校验来源追溯与未核实标记，再调用宿主已安装的 `office` 工具写出目标交付物；若宿主未启用 `office` 能力，则降级输出 Markdown/CSV 并明确告知未生成 Office 文件。

## 命令、工具与界面

| 组件 | 名称 | 用途 |
|---|---|---|
| Skill | `fin-deliver` | 将财务工作底稿与核对结果整理为可编辑 XLSX / Word / PDF |
| Skill | `research-deliver` | 将研究与投研报告整理为 HTML / Word / PPT，保留核验状态与缺口 |
| Command | `/deliver` | 在 Standard 预设会话中启动交付物生成与核查流程 |

## 配置

插件为纯技能包，无需额外 Cordis Config 键。技能分工、宿主依赖与合成样例说明见 [docs/configuration.md](docs/configuration.md)。

```yaml
- insert:
    - id: dsh-deliverables
      name: dsh-deliverables
```

## 安全边界、权限与已知限制

- **纯技能零外联**：不新增工具、后台任务、本地存储、网络请求、遥测或额外模型调用；所有文件读写均通过宿主既有工具与你的授权执行。
- **防篡改与边界约束**：不编造数字、引用或结论，不隐藏未核实项，不把 `unverified` 改写为 `verified`；原始明细流水不直接塞入交付物，仅放必要字段、汇总与脱敏样本；不覆盖或删除源文件。
- **宿主 `office` 依赖**：生成真实 XLSX/DOCX/PDF/PPTX 依赖宿主官方 `office` 能力；`document_render` 输出的图片在部分 Web UI 中可能不直接展示，验收请以生成的 PDF 或实际文件为准。
- **专业结论免责**：不代替作者、财务、审计、税务或资助方出具鉴证、审计或投资结论。

## 兼容性

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式）
- **Node.js**：`^24.22.3 || >=26.13.1`（零运行时依赖）

## 扩展与进阶

可参考 `samples/README.md` 查看预生成的合成演示文件（`samples/out/demo.xlsx`、`demo.pptx`、`demo.html`），并运行 `npm run e2e` 或 `npm test` 验证技能加载、frontmatter 边界与命令注册。

## FAQ

- **没有安装宿主官方 `office` 能力也能用吗？**
  可以运行，但技能会降级为输出 Markdown/CSV，并明确说明未生成 Office 文件，绝不伪造交付物。
- **推荐搭配哪些上游输入插件？**
  财务交付推荐搭配 `dsh-fin-statement`、`dsh-finops-suite`；研究交付推荐搭配 `dsh-research-report`、`dsh-industry-research`、`dsh-fund-research`。
- **交付物会修改或覆盖我的原始输入文件吗？**
  不会。原稿保持不变，所有生成文件由宿主工具写入工作区新路径。

## 生态与互操作

作为 PerryLink 财务与研究插件家族的统一交付出口，衔接 `dsh-fin-statement`、`dsh-finops-suite`、`dsh-research-report`、`dsh-industry-research` 与 `dsh-fund-research`。完整 99 个插件清单见 [docs/family.md](docs/family.md)。

## 开发与许可证

- 本地验证：`npm test`（`node --test test/*.test.mjs`）
- 许可证：Apache-2.0（见 [LICENSE](LICENSE)）

<!-- automd:footer -->
© PerryLink · Apache-2.0 · [GitHub](https://github.com/PerryLink/dsh-deliverables)
<!-- /automd:footer -->
