# dsh-deliverables

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | **हिन्दी** | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

**DeepSeek Harness (DSH 0.3/0.4.x)** के लिए केवल-स्किल डिलीवरेबल पैक: `fin-deliver`, `research-deliver` और `/deliver` कमांड पंजीकृत करता है ताकि मौजूदा वित्तीय वर्कपेपर व शोध रिपोर्ट को स्रोत-ट्रेस करने योग्य और संपादन योग्य XLSX / Word / PDF / HTML / PPT में बदला जा सके।

## इंस्टॉलेशन

```bash
dsh plugin --profile <profile> add dsh-deliverables
```

- **संगतता**: DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` (`0.4.1-alpha.1` डिफ़ॉल्ट PTC मोड संगत), Node.js `^24.22.3 || >=26.13.1`, शून्य रनटाइम निर्भरता।
- **होस्ट `office` निर्भरता**: XLSX / Word / PDF / PPT के लिए होस्ट की आधिकारिक `office` क्षमता आवश्यक है; अनुपलब्ध होने पर Markdown / CSV आउटपुट करता है।

## स्किल्स और कमांड

यह केवल-स्किल पैक है (कोई अलग Web UI या अतिरिक्त टूल नहीं) जो 2 स्किल और 1 कमांड पंजीकृत करता है:

| घटक | नाम | उद्देश्य |
| --- | --- | --- |
| Skill | `fin-deliver` | वित्तीय वर्कपेपर को स्रोत व हैश सहित संपादन योग्य XLSX / Word / PDF में पैकेज करता है। |
| Skill | `research-deliver` | शोध रिपोर्ट को सत्यापन स्थिति (`verified` / `mismatch` आदि) और उद्धरण परिशिष्ट सहित HTML / Word / PPT में बदलता है। |
| Command | `/deliver` | `Standard` सत्र में डिलीवरेबल निर्माण और पूर्व-जांच शुरू करता है। |

## सामान्य उपयोग

1. **शोध रिपोर्ट डिलीवरी**: `Standard` सत्र में `/deliver` चलाकर `samples/report-input.md` को Word या PPT में बदलें।
2. **वित्तीय वर्कपेपर**: `samples/workpaper-input.json` से फ़ॉर्मूला पुनर्गणना सहित मासिक क्लोज़ XLSX तैयार करें।
3. **सुरक्षित फ़ॉलबैक**: होस्ट `office` बंद होने पर स्पष्ट सूचना के साथ Markdown / CSV देता है।

## कॉन्फ़िगरेशन

`cordis.patch.yml` द्वारा माउंट होता है और किसी अतिरिक्त कॉन्फ़िगरेशन कुंजी की आवश्यकता नहीं है। विवरण [docs/configuration.md](docs/configuration.md) में देखें।

## सुरक्षा और गोपनीयता

- **केवल-स्किल व शून्य नेटवर्क**: कोई अतिरिक्त टूल, बैकग्राउंड जॉब, स्थानीय स्टोरेज या नेटवर्क अनुरोध नहीं जोड़ता।
- **अखंडता सीमाएं**: कभी आंकड़े या उद्धरण नहीं गढ़ता, मूल फ़ाइलें ओवरराइट नहीं करता और पेशेवर ऑडिट या कर सलाह का विकल्प नहीं है।

## दस्तावेज़ और लाइसेंस

- चीनी मार्केट विवरण: [docs/MARKET-zh.md](docs/MARKET-zh.md) · अंग्रेज़ी मार्केट विवरण: [docs/MARKET-en.md](docs/MARKET-en.md)
- कॉन्फ़िगरेशन: [docs/configuration.md](docs/configuration.md) · स्क्रीनशॉट योजना: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- लाइसेंस: Apache-2.0 (विवरण के लिए [LICENSE](LICENSE) देखें)
