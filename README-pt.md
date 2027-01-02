# dsh-deliverables

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | **Português** | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

Pacote somente de skills (Skill Pack) para **DeepSeek Harness (DSH 0.3/0.4.x)**: registra `fin-deliver`, `research-deliver` e o comando `/deliver` para orquestrar a capacidade oficial `office` do host e transformar papéis de trabalho e pesquisas em XLSX, Word, PDF, HTML e PPT editáveis e rastreáveis.

## Instalação

```bash
dsh plugin --profile <profile> add dsh-deliverables
```

- **Compatibilidade**: DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` (adaptado ao modo PTC padrão de `0.4.1-alpha.1`), Node.js `^24.22.3 || >=26.13.1`, zero dependências de runtime.
- **Dependência `office` do host**: Gerar XLSX / Word / PDF / PPT requer a capacidade `office` habilitada no host; caso contrário, recorre a Markdown / CSV automaticamente.

## Skills e comandos

Pacote somente de skills (sem Web UI própria nem ferramentas extras) com 2 skills e 1 comando:

| Componente | Nome | Finalidade |
| --- | --- | --- |
| Skill | `fin-deliver` | Organiza papéis de trabalho financeiros em XLSX / Word / PDF editáveis preservando fontes e hashes. |
| Skill | `research-deliver` | Organiza relatórios de pesquisa em HTML / Word / PPT preservando status de verificação e citações. |
| Command | `/deliver` | Inicia o fluxo de formatação e checagem pré-entrega em sessões `Standard`. |

## Fluxo típico

1. **Entregáveis de pesquisa**: Execute `/deliver` em uma sessão `Standard` para formatar `samples/report-input.md` em Word ou PPT.
2. **Papéis financeiros**: Converta `samples/workpaper-input.json` em uma planilha XLSX mensal com recálculo de fórmulas e fontes.
3. **Fallback seguro**: Quando `office` não estiver ativo no host, entrega Markdown / CSV com aviso claro.

## Configuração

Montado via `cordis.patch.yml` sem necessidade de chaves adicionais. Detalhes em [docs/configuration.md](docs/configuration.md).

## Segurança e privacidade

- **Somente skills e zero rede**: Não adiciona ferramentas, tarefas em segundo plano, armazenamento local ou chamadas de rede.
- **Limites de integridade**: Nunca fabrica números ou citações, não sobrescreve arquivos originais e não substitui auditoria profissional.

## Documentação e licença

- Ficha de mercado em chinês: [docs/MARKET-zh.md](docs/MARKET-zh.md) · Ficha em inglês: [docs/MARKET-en.md](docs/MARKET-en.md)
- Configuração: [docs/configuration.md](docs/configuration.md) · Roteiro de capturas: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Licença: Apache-2.0 (consulte [LICENSE](LICENSE))
