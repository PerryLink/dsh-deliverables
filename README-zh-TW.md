# dsh-deliverables

[简体中文](README.md) | [English](README-en.md) | **繁體中文** | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

面向 **DeepSeek Harness（DSH 0.3/0.4.x）** 的純技能交付物外掛包（Skill Pack）：註冊 `fin-deliver` 與 `research-deliver` 技能及 `/deliver` 命令，編排宿主官方 `office` 能力，將既有財務底稿與研究報告整理為來源可追溯、可編輯的 XLSX / Word / PDF / HTML / PPT 交付檔。

## 安裝

```bash
dsh plugin --profile <profile> add dsh-deliverables
```

- **相容性**：DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`（已適配 `0.4.1-alpha.1` 預設 PTC 模式），Node.js `^24.22.3 || >=26.13.1`，零執行期相依。
- **宿主 `office` 相依**：純技能外掛；產出 XLSX / Word / PDF / PPT 需宿主啟用官方 `office` 能力，否則自動降級輸出 Markdown / CSV。

## 技能與命令

本外掛為純技能包（無獨立 Web UI、不新增工具），註冊 2 個技能與 1 個命令：

| 元件 | 名稱 | 用途 |
| --- | --- | --- |
| Skill | `fin-deliver` | 將財務工作底稿整理為可編輯 XLSX / Word / PDF，保留來源與雜湊。 |
| Skill | `research-deliver` | 將研究報告整理為 HTML / Word / PPT，嚴格保留核驗狀態與引用附錄。 |
| Command | `/deliver` | 在 `Standard` 預設會話中啟動交付物整理與交付前核查。 |

## 典型用法

1. **研究報告交付**：輸入 `/deliver` 將 `samples/report-input.md` 整理為可編輯 Word 報告或 PPT。
2. **財務底稿交付**：將 `samples/workpaper-input.json` 整理為含公式重算與來源追溯欄位的月結底稿 XLSX。
3. **無 `office` 降級**：宿主未開啟 `office` 時自動輸出 Markdown / CSV 並明確告知。

## 設定

外掛透過 `cordis.patch.yml` 掛載，無需額外設定鍵。詳見 [docs/configuration.md](docs/configuration.md)。

## 安全與隱私

- **純技能零外聯**：不新增工具、背景任務、獨立儲存或網路請求，所有讀寫均經宿主授權。
- **防竄改邊界**：不編造數字或引用，不覆寫原始檔，亦不取代專業財務、審計或稅務鑑證。

## 更多文件與授權

- 中文市場說明：[docs/MARKET-zh.md](docs/MARKET-zh.md) · 英文市場說明：[docs/MARKET-en.md](docs/MARKET-en.md)
- 設定說明：[docs/configuration.md](docs/configuration.md) · 實拍截圖分鏡計畫：[docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 開源授權：Apache-2.0（詳見 [LICENSE](LICENSE)）
