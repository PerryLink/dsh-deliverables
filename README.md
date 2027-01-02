# dsh-deliverables

**简体中文** | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

面向 **DeepSeek Harness（DSH 0.3/0.4.x）** 的纯技能交付物插件包（Skill Pack）：注册 `fin-deliver` 与 `research-deliver` 技能及 `/deliver` 快捷命令，编排宿主官方 `office` 能力，将已有财务底稿与研究报告整理为来源可追溯、状态不篡改、可编辑的 XLSX / Word / PDF / HTML / PPT 交付文件。

## 安装

```bash
dsh plugin --profile <profile> add dsh-deliverables
```

- **兼容性**：DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` 默认 PTC 模式），Node.js `^24.22.3 || >=26.13.1`，零运行时依赖。
- **宿主 `office` 依赖**：本包为纯技能插件（CLI 安装，Desktop GUI 列表显示 `not-bundle` 属正常现象）；生成 XLSX / Word / PDF / PPT 需宿主已启用官方 `office` 能力，否则自动降级输出 Markdown / CSV。

## 技能与命令

本插件为纯技能包（无独立 Web UI、不新增工具），注册 2 个技能与 1 个命令：

| 组件 | 名称 | 用途 |
| --- | --- | --- |
| Skill | `fin-deliver` | 将财务工作底稿与核对结果整理为可编辑 XLSX / Word / PDF，保留数字来源、哈希与原始输出。 |
| Skill | `research-deliver` | 将研究与投研报告整理为 HTML / Word / PPT，严格保留 `verified` / `mismatch` / `not_found` / `unreviewed` / `retracted` 状态与引用附录。 |
| Command | `/deliver` | 在 `Standard` 预设会话中一键启动交付物整理与交付前格式/占位符核查流程。 |

## 典型用法

1. **研究报告交付**：在 `Standard` 会话中输入 `/deliver`，将 `samples/report-input.md` 整理为带引用附录与核验状态的可编辑 Word 报告或 PPT。
2. **财务底稿交付**：通过 `/deliver` 将 `samples/workpaper-input.json` 整理为含公式重算与来源追溯列的月结底稿 XLSX。
3. **无 `office` 降级**：若宿主未开启 `office` 能力，自动输出结构化 Markdown / CSV 并明确提示未生成 Office 二进制文件。

## 配置

插件通过 `cordis.patch.yml` 挂载，无需额外配置键。技能分工、宿主依赖与合成样例说明见 [docs/configuration.md](docs/configuration.md)。

## 安全与隐私

- **纯技能零外联**：不新增工具、后台任务、独立存储、网络请求、遥测或额外模型调用；所有文件读写均经宿主授权执行。
- **防篡改与边界约束**：不编造数字或引用，不把 `unverified` 改写为 `verified`，不覆盖或删除源文件；不代替财务、审计、税务或投资专业鉴证。

## 更多文档与许可

- 中文市场说明：[docs/MARKET-zh.md](docs/MARKET-zh.md) · 英文市场说明：[docs/MARKET-en.md](docs/MARKET-en.md)
- 配置与样例说明：[docs/configuration.md](docs/configuration.md) · 实拍截图分镜计划：[docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 开源协议：Apache-2.0（详见 [LICENSE](LICENSE)）
