# dsh-deliverables

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | **Español** | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

Paquete solo de habilidades (Skill Pack) para **DeepSeek Harness (DSH 0.3/0.4.x)**: registra las habilidades `fin-deliver` y `research-deliver` junto al comando `/deliver` para orquestar las capacidades oficiales `office` del host y convertir papeles de trabajo o informes en XLSX, Word, PDF, HTML y PPT editables y trazables.

## Instalación

```bash
dsh plugin --profile <profile> add dsh-deliverables
```

- **Compatibilidad**: DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` (adaptado al modo PTC predeterminado de `0.4.1-alpha.1`), Node.js `^24.22.3 || >=26.13.1`, cero dependencias en tiempo de ejecución.
- **Dependencia `office` del host**: Generar XLSX / Word / PDF / PPT requiere que el host tenga habilitada la capacidad `office`; de lo contrario, genera Markdown / CSV automáticamente.

## Habilidades y comandos

Paquete solo de habilidades (sin Web UI independiente ni herramientas adicionales) con 2 habilidades y 1 comando:

| Componente | Nombre | Propósito |
| --- | --- | --- |
| Skill | `fin-deliver` | Empaqueta papeles de trabajo financieros en XLSX / Word / PDF editables conservando fuentes y hashes. |
| Skill | `research-deliver` | Empaqueta informes de investigación en HTML / Word / PPT manteniendo estados de verificación y citas. |
| Command | `/deliver` | Inicia el flujo de entrega y verificación previa de marcadores en sesiones `Standard`. |

## Flujo habitual

1. **Entregables de investigación**: Ejecuta `/deliver` en una sesión `Standard` para convertir `samples/report-input.md` en Word o PPT editable.
2. **Papeles financieros**: Transforma `samples/workpaper-input.json` en un libro XLSX de cierre mensual con recálculo de fórmulas y trazabilidad.
3. **Respaldo seguro**: Si `office` está desactivado en el host, entrega Markdown / CSV con aviso explícito.

## Configuración

Se monta mediante `cordis.patch.yml` y no requiere claves adicionales de configuración. Detalles en [docs/configuration.md](docs/configuration.md).

## Seguridad y privacidad

- **Solo habilidades y cero red**: No añade herramientas, tareas en segundo plano, almacenamiento propio ni llamadas de red.
- **Integridad de datos**: Nunca inventa cifras ni citas, no sobrescribe archivos fuente y no sustituye una auditoría o dictamen profesional.

## Documentación y licencia

- Ficha de mercado en chino: [docs/MARKET-zh.md](docs/MARKET-zh.md) · Ficha en inglés: [docs/MARKET-en.md](docs/MARKET-en.md)
- Configuración: [docs/configuration.md](docs/configuration.md) · Plan de capturas: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Licencia: Apache-2.0 (ver [LICENSE](LICENSE))
