# dsh-deliverables

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | **한국어** | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

**DeepSeek Harness(DSH 0.3/0.4.x)**용 스킬 전용 산출물 팩(Skill Pack)입니다. `fin-deliver`, `research-deliver` 스킬과 `/deliver` 명령을 등록해 호스트 공식 `office` 기능으로 기존 재무 조서와 리서치 보고서를 출처 추적 가능하고 편집 가능한 XLSX / Word / PDF / HTML / PPT로 정리합니다.

## 설치

```bash
dsh plugin --profile <profile> add dsh-deliverables
```

- **호환성**: DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`(`0.4.1-alpha.1` 기본 PTC 모드 지원), Node.js `^24.22.3 || >=26.13.1`, 런타임 의존성 없음.
- **호스트 `office` 의존성**: XLSX / Word / PDF / PPT 생성에는 호스트 공식 `office` 기능이 필요하며, 비활성화 시 Markdown / CSV로 안전하게 폴백합니다.

## 스킬 및 명령

독립 Web UI나 추가 도구 없이 2개 스킬과 1개 명령을 제공합니다.

| 구성 요소 | 이름 | 용도 |
| --- | --- | --- |
| Skill | `fin-deliver` | 재무 조서와 대사 결과를 출처·해시 보존 상태로 편집 가능한 XLSX / Word / PDF로 정리. |
| Skill | `research-deliver` | 리서치 보고서를 검증 상태(`verified` / `mismatch` 등)와 인용 부록을 유지한 채 HTML / Word / PPT로 구성. |
| Command | `/deliver` | `Standard` 세션에서 산출물 생성 및 전달 전 점검 워크플로 실행. |

## 주요 사용 흐름

1. **리서치 산출물 생성**: `Standard` 세션에서 `/deliver`로 `samples/report-input.md`를 Word 보고서나 PPT로 정리합니다.
2. **재무 조서 정리**: `samples/workpaper-input.json`을 수식 재계산과 출처 열이 포함된 월말 결산 XLSX로 생성합니다.
3. **안전 폴백**: 호스트 `office`가 꺼져 있으면 구조화된 Markdown / CSV를 출력하고 명확히 알립니다.

## 설정

`cordis.patch.yml`로 마운트되며 별도의 플러그인 설정 키가 필요하지 않습니다. 자세한 내용은 [docs/configuration.md](docs/configuration.md)를 참조하세요.

## 보안 및 개인정보

- **스킬 전용·외부 통신 없음**: 추가 도구·백그라운드 작업·독립 저장소·네트워크 호출 없이 호스트 권한으로만 동작합니다.
- **무결성 경계**: 수치나 인용을 지어내지 않고 원본 파일을 덮어쓰지 않으며 전문 회계·감사·세무 의견을 대체하지 않습니다.

## 문서 및 라이선스

- 중국어 마켓 안내: [docs/MARKET-zh.md](docs/MARKET-zh.md) · 영어 마켓 안내: [docs/MARKET-en.md](docs/MARKET-en.md)
- 설정 안내: [docs/configuration.md](docs/configuration.md) · 스크린샷 계획: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 라이선스: Apache-2.0 ([LICENSE](LICENSE) 참조)
