# dsh-deliverables

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | **Русский**

Пакет навыков (Skill Pack) для **DeepSeek Harness (DSH 0.3/0.4.x)**: регистрирует навыки `fin-deliver`, `research-deliver` и команду `/deliver`, используя официальные возможности `office` хоста для превращения рабочих таблиц и отчётов в редактируемые XLSX, Word, PDF, HTML и PPT с прослеживаемыми источниками.

## Установка

```bash
dsh plugin --profile <profile> add dsh-deliverables
```

- **Совместимость**: DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` (адаптировано к режиму PTC по умолчанию в `0.4.1-alpha.1`), Node.js `^24.22.3 || >=26.13.1`, без runtime-зависимостей.
- **Зависимость от `office` хоста**: Создание XLSX / Word / PDF / PPT требует включённого модуля `office` на хосте; иначе выполняется откат к Markdown / CSV.

## Навыки и команды

Пакет только из навыков (без отдельного Web UI и без новых инструментов): 2 навыка и 1 команда:

| Компонент | Название | Назначение |
| --- | --- | --- |
| Skill | `fin-deliver` | Оформляет финансовые рабочие документы в редактируемые XLSX / Word / PDF с сохранением источников и хешей. |
| Skill | `research-deliver` | Оформляет исследовательские отчёты в HTML / Word / PPT с сохранением статусов проверки и ссылок. |
| Command | `/deliver` | Запускает сборку и предвыпускную проверку материалов в сессии `Standard`. |

## Типовой сценарий

1. **Исследовательские материалы**: Выполните `/deliver` в сессии `Standard`, чтобы оформить `samples/report-input.md` в Word или PPT.
2. **Финансовые таблицы**: Преобразуйте `samples/workpaper-input.json` в книгу XLSX с пересчётом формул и колонками источников.
3. **Безопасный откат**: При отключённом `office` формируются структурированные Markdown / CSV с явным уведомлением.

## Конфигурация

Подключается через `cordis.patch.yml` и не требует дополнительных ключей конфигурации. Подробности см. в [docs/configuration.md](docs/configuration.md).

## Безопасность и приватность

- **Только навыки, без сети**: Не добавляет инструменты, фоновые задачи, локальное хранилище или сетевые запросы.
- **Границы целостности**: Не выдумывает цифры и цитаты, не перезаписывает исходные файлы и не заменяет профессиональный аудит.

## Документация и лицензия

- Описание для маркета (китайский): [docs/MARKET-zh.md](docs/MARKET-zh.md) · (английский): [docs/MARKET-en.md](docs/MARKET-en.md)
- Конфигурация: [docs/configuration.md](docs/configuration.md) · План скриншотов: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Лицензия: Apache-2.0 (см. [LICENSE](LICENSE))
