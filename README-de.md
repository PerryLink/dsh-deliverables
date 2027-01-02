# dsh-deliverables

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | **Deutsch** | [Русский](README-ru.md)

Reines Skill-Pack für **DeepSeek Harness (DSH 0.3/0.4.x)**: registriert `fin-deliver`, `research-deliver` und den Befehl `/deliver`, um über die offizielle `office`-Fähigkeit des Hosts bestehende Arbeitspapiere und Berichte in bearbeitbare, quellenbelegte XLSX-, Word-, PDF-, HTML- und PPT-Dateien zu überführen.

## Installation

```bash
dsh plugin --profile <profile> add dsh-deliverables
```

- **Kompatibilität**: DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` (angepasst an den Standard-PTC-Modus von `0.4.1-alpha.1`), Node.js `^24.22.3 || >=26.13.1`, ohne Laufzeitabhängigkeiten.
- **Host-`office`-Abhängigkeit**: Für XLSX / Word / PDF / PPT muss `office` im Host aktiviert sein; andernfalls erfolgt ein sauberer Rückfall auf Markdown / CSV.

## Skills & Befehle

Reines Skill-Pack (ohne eigene Web UI und ohne zusätzliche Werkzeuge) mit 2 Skills und 1 Befehl:

| Komponente | Name | Zweck |
| --- | --- | --- |
| Skill | `fin-deliver` | Überführt Finanz-Arbeitspapiere mit Quellen und Hashes in bearbeitbare XLSX / Word / PDF. |
| Skill | `research-deliver` | Überführt Studienberichte unter Erhalt von Prüfstatus und Zitaten in HTML / Word / PPT. |
| Command | `/deliver` | Startet Erstellung und Vorab-Prüfung von Lieferobjekten in `Standard`-Sitzungen. |

## Typischer Ablauf

1. **Forschungsberichte**: In einer `Standard`-Sitzung `/deliver` ausführen, um `samples/report-input.md` als Word oder PPT auszugeben.
2. **Finanz-Arbeitspapiere**: `samples/workpaper-input.json` in eine Monatsabschluss-XLSX mit Formel-Neuberechnung umwandeln.
3. **Sicherer Rückfall**: Ohne aktives `office` werden strukturierte Markdown-/CSV-Dateien mit klarem Hinweis erzeugt.

## Konfiguration

Wird über `cordis.patch.yml` eingebunden und benötigt keine zusätzlichen Konfigurationsschlüssel. Details siehe [docs/configuration.md](docs/configuration.md).

## Sicherheit & Datenschutz

- **Nur Skills & kein Netzwerk**: Fügt weder Werkzeuge, Hintergrundjobs, eigenen Speicher noch Netzwerkaufrufe hinzu.
- **Integritätsgrenzen**: Erfindet keine Zahlen oder Quellen, überschreibt keine Quelldateien und ersetzt keine professionelle Prüfung.

## Dokumentation & Lizenz

- Chinesische Marktbeschreibung: [docs/MARKET-zh.md](docs/MARKET-zh.md) · Englische Marktbeschreibung: [docs/MARKET-en.md](docs/MARKET-en.md)
- Konfiguration: [docs/configuration.md](docs/configuration.md) · Screenshot-Storyboard: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Lizenz: Apache-2.0 (siehe [LICENSE](LICENSE))
