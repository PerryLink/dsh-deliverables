# dsh-deliverables

DeepSeek Harness 的**交付物 Skill Pack**（skill-only 插件）。它只注册两个 skill：`fin-deliver` 和 `research-deliver`，以及 `/deliver` 命令，把已有工具/报告的产物转成可编辑、可追溯、可交付的 XLSX/Word/PDF、HTML 或 PPT；不新增工具、存储、网络或模型调用。

> **非官方声明**：社区插件，与 DeepSeek 官方无关，未经官方审核、认证或安全审计。
> English: [README-en.md](README-en.md)

最近一次核验：2026-12-19 · DeepSeek Harness `0.3.0-rc.4`（`dsh --version`）· Node `v24.22.3`。

## 安装（npm）

0.1.3 起可从 npm 安装：

```sh
dsh plugin --profile <name> add dsh-deliverables@0.1.3
```

也可以下载 [最新 Release](https://github.com/PerryLink/dsh-deliverables/releases/latest) 的 `dsh-deliverables-0.1.2.tgz` 后离线安装：

```sh
dsh plugin --profile <name> add ./dsh-deliverables-0.1.2.tgz
```

真实生成 Office 文件需要官方 `office` 能力（`document_convert`、`document_recalculate`、`document_render`、`present`）；没有它时，skill 只能输出 Markdown/CSV，并会明确说明未生成 Office 文件。建议按交付物类型同时安装输入工具，例如 `dsh-fin-statement`、`dsh-finops-suite`、`dsh-research-report`、`dsh-industry-research`、`dsh-fund-research`。

## 3–5 分钟快速开始

1. 安装本包，并确认当前会话可以使用官方 `office` skill；如需处理真实财务/研究输入，再安装对应的输入工具。
2. 启动 profile（例如 `dsh web`），在 **Standard** 预设下新开会话。
3. 输入 `/deliver`，然后给出要处理的文件与格式；例如要求用 `research-deliver` 把 `samples/report-input.md` 转成 HTML/Word，或用 `fin-deliver` 把 `samples/workpaper-input.json` 整理成月结底稿。
4. 期望行为：`research-deliver` 保留 `verified`/`unverified`/`unreviewed` 等状态、引用附录与缺口；`fin-deliver` 为每个数字保留来源/哈希/定位；不编造数字、引用或结论。
5. 缺少 `office` 或输入工具时，skill 应明确写“未运行”或“未生成 Office 文件”，不要伪造交付物。
6. `samples/out/demo.xlsx`、`demo.pptx`、`demo.html` 是用仓库中的合成样例预先生成的演示文件，不是客户数据，也不是 DSH 运行截图；样例与验收步骤见 [samples/README.md](samples/README.md)。

## 它做什么

- `fin-deliver`：财务月结底稿（XLSX）、Word memo、PDF；每个数字带来源/哈希/定位；保留原始工具输出。
- `research-deliver`：研究/行业/基金报告的 HTML 一页纸、Word、PPT；保留 `verified` / `mismatch` / `not_found` / `unreviewed` / `retracted` 状态与“未检查项”。
- 统一使用官方 `office` 工具完成转换、重算、渲染与 `present`，不另造渲染器/PPT 引擎。

## 安全、权限与数据

- **skill-only**：只注册两个 skill 和 `/deliver` 命令；不新增工具、存储、后台任务、网络请求或模型调用。
- **权限**：只调用宿主中已安装的 `office` 与输入工具；文件读写、转换和渲染的权限范围由宿主工具与你的授权决定。
- **数据**：包本身不读写业务文件、不向外部发送数据；原始流水/明细不写入交付物，只放必要字段、汇总和脱敏样本。生成文件由宿主工具写到工作区。
- **遥测**：无。没有统计、分析、崩溃上报或外部端点。

## 边界

- 不编造数字、引用、结论；不隐藏未核实项；不把 `unverified` 改写成 `verified`。
- 不写审计意见/鉴证结论/税务结论/伦理或资助结论；不替代作者、财务或 IRB/资助方判断。
- 原稿保持可编辑；不覆盖或删除源文件；交付前校验格式、占位符、来源和打开情况。
- `document_render` 生成的图片可能不在 Web UI 显示，验收看 PDF 或实际文件。

## 兼容性与验证

- `engines.node`：`^22.19.0 || >=24.0.0`；`engines.dsh`：覆盖 `0.2.x` 到 `<0.4.0-0`。本机使用 DeepSeek Harness `0.3.0-rc.4`、Node `v24.22.3` 核验；截至 2026-12-19 未发布 `0.3.0` 正式版，因此不声称已验证 `0.3.0` final。
- 2026-12-19：`npm test` **11/11 通过**（skill 加载、frontmatter 边界、命令注册与回退、包元数据）。
- 2026-12-19：在临时 `DSH_HOME` 中安装本包 tarball 并核对 `--dump-config` 插件行；五个 workbench 包均可安装。
- 未在真实客户项目上生成并验收交付物；`samples/out/` 是由合成样例生成的演示文件，不构成客户案例或审计/投资意见。

## License

Apache-2.0
