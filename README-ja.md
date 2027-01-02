# dsh-deliverables

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | **日本語** | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

**DeepSeek Harness（DSH 0.3/0.4.x）** 向けのスキル専用成果物パック（Skill Pack）です。`fin-deliver`、`research-deliver` スキルと `/deliver` コマンドを登録し、ホスト公式 `office` 機能を用いて既存の財務調書や調査レポートを出典追跡可能・編集可能な XLSX / Word / PDF / HTML / PPT へ整形します。

## インストール

```bash
dsh plugin --profile <profile> add dsh-deliverables
```

- **互換性**：DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`（`0.4.1-alpha.1` デフォルト PTC モード対応）、Node.js `^24.22.3 || >=26.13.1`、ランタイム依存ゼロ。
- **ホスト `office` 依存**：XLSX / Word / PDF / PPT 出力にはホストの公式 `office` 機能が必要で、無効時は Markdown / CSV へ安全にフォールバックします。

## スキルとコマンド

独立した Web UI や追加ツールを持たないスキル専用パックで、2 スキルと 1 コマンドを提供します。

| コンポーネント | 名称 | 用途 |
| --- | --- | --- |
| Skill | `fin-deliver` | 財務調書や照合結果を出典・ハッシュ付きで編集可能な XLSX / Word / PDF へ整形。 |
| Skill | `research-deliver` | 調査レポートを `verified` / `mismatch` 等の検証状態と引用付録を保持したまま HTML / Word / PPT 化。 |
| Command | `/deliver` | `Standard` セッションで成果物生成と提出前チェックを開始。 |

## 主な使い方

1. **調査レポート成果物**：`Standard` セッションで `/deliver` を実行し、`samples/report-input.md` を編集可能な Word / PPT に整形します。
2. **財務調書成果物**：`samples/workpaper-input.json` を数式再計算・出典列付きの月次 XLSX へまとめます。
3. **フォールバック動作**：ホスト `office` が無効な場合は Markdown / CSV を出力し明示的に通知します。

## 設定

`cordis.patch.yml` でマウントされ、追加の設定キーは不要です。詳細は [docs/configuration.md](docs/configuration.md) を参照してください。

## セキュリティとプライバシー

- **スキル専用・外部通信ゼロ**：ツール・常駐処理・独自ストレージ・外部通信を追加せず、すべての入出力はホスト権限に従います。
- **改ざん防止境界**：数値や出典を捏造せず、元ファイルを上書き・削除せず、専門家の監査・税務判断を代替しません。

## ドキュメントとライセンス

- 中国語マーケット説明：[docs/MARKET-zh.md](docs/MARKET-zh.md) · 英語マーケット説明：[docs/MARKET-en.md](docs/MARKET-en.md)
- 設定詳細：[docs/configuration.md](docs/configuration.md) · スクリーンショット計画：[docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- ライセンス：Apache-2.0（詳細は [LICENSE](LICENSE) を参照）
