# dsh-deliverables

DeepSeek Harness 的**交付物 Skill Pack**（skill-only 插件）。它只注册两个 skill：`fin-deliver` 和 `research-deliver`，把已有工具/报告的产物转成可编辑、可追溯、可交付的 XLSX/Word/PDF、HTML 或 PPT；不新增工具、存储、网络或模型调用。

> 社区插件，与 DeepSeek 官方无关。

最近一次核验：DeepSeek Harness `dsh-v0.3.0-rc.4`（2026-12-18）。

## 安装（GitHub Release，当前可用）

从 [最新 Release](https://github.com/PerryLink/dsh-deliverables/releases/latest) 下载 `dsh-deliverables-0.1.1.tgz`，然后：

```sh
dsh plugin --profile <name> add ./dsh-deliverables-0.1.1.tgz
```

当前 npm 首版尚未发布；GitHub Release 提供可安装 tarball。

## 安装与前置

```sh
dsh plugin add dsh-deliverables
```

建议同时安装官方 `office` 能力、`dsh-fin-statement`、`dsh-finops-suite`、`dsh-research-report`、`dsh-industry-research`、`dsh-fund-research` 中与你的交付物相关的包。没有 `office` 时，skill 只能输出 Markdown/CSV，并会明确说明未生成 Office 文件。

## 它做什么

- `fin-deliver`：财务月结底稿（XLSX）、Word memo、PDF；每个数字带来源/哈希/定位；保留原始工具输出。
- `research-deliver`：研究/行业/基金报告的 HTML 一页纸、Word、PPT；保留 `verified` / `mismatch` / `not_found` / `unreviewed` / `retracted` 状态与“未检查项”。
- 统一使用官方 `office` 工具完成转换、重算、渲染与 `present`，不另造渲染器/PPT 引擎。

## 边界

- 不编造数字、引用、结论；不隐藏未核实项；不把 `unverified` 改写成 `verified`。
- 不写审计意见/税务结论/投资建议；不替代作者、财务或 IRB/资助方判断。
- 原稿保持可编辑；交付前校验格式、占位符、来源和打开情况。
- `document_render` 生成的图片可能不在 Web UI 显示，验收看 PDF。

## 验证

```sh
npm test
```

2026-12-18：本机 Node `v24.22.3` 下 `npm test` **3/3 通过**；`engines.dsh` 已追加 `>=0.3.0-0 <0.4.0-0`，semver 实测接受 `0.3.0-rc.4`、拒绝 `0.4.0-0`。本包为 skill-only（无宿主运行时/无工具/无存储），未在真实 DSH profile 中验证安装/激活。

## License

Apache-2.0
