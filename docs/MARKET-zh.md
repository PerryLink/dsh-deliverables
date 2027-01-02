# Deliverables 市场说明（中文）

## 一句话定位

`dsh-deliverables` 是面向 **DeepSeek Harness（DSH 0.3/0.4.x）** 的纯技能交付物插件包（Skill Pack）：注册 `fin-deliver` 与 `research-deliver` 技能及 `/deliver` 快捷命令，将已有财务底稿、核验报告与研究材料整理为来源可追溯、状态不篡改、可继续编辑的 XLSX / Word / PDF / HTML / PPT 交付物。

## 核心能力

- **`fin-deliver` 财务交付技能**：面向月结底稿（XLSX）、Word 备忘录与 PDF，保留关键数字来源、哈希与定位信息，不覆盖原始工具输出。
- **`research-deliver` 研究交付技能**：面向研究、行业与投研报告的 HTML 一页纸、Word 与 PPT，严格保留 `verified` / `mismatch` / `not_found` / `unreviewed` / `retracted` 状态、引用附录与未检查项。
- **`/deliver` 快捷命令**：在 `Standard` 预设会话中一键启动交付物整理与交付前格式/占位符核查。
- **复用宿主官方 `office` 能力**：零自造渲染器，直接编排宿主 `document_convert`、`document_recalculate`、`document_render` 与 `present`；宿主未启用 `office` 时自动降级输出 Markdown / CSV。

## 为什么选择它

- **纯技能零外联**：不新增工具、后台任务、独立存储、网络请求或额外模型调用，所有读写均通过宿主授权执行。
- **防篡改与边界约束**：绝不编造数字、引用或结论，不隐藏未核实项，不覆盖或删除源文件；不代替专业财务、审计或税务鉴证。

## 安装与配置

```bash
dsh plugin --profile <profile> add dsh-deliverables
```

纯技能包无需额外插件配置键，详情见 [configuration.md](configuration.md)。

## 兼容性与许可

- **DSH 版本**：`>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` 默认 PTC 模式）
- **Node.js 版本**：`^24.22.3 || >=26.13.1`
- **开源协议**：Apache-2.0（详见 [LICENSE](../LICENSE)）
