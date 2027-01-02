# dsh-deliverables

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | **Français** | [Deutsch](README-de.md) | [Русский](README-ru.md)

Pack de compétences uniquement (Skill Pack) pour **DeepSeek Harness (DSH 0.3/0.4.x)** : enregistre `fin-deliver`, `research-deliver` et la commande `/deliver` afin d'orchestrer la capacité officielle `office` de l'hôte et de transformer dossiers de travail ou rapports en XLSX, Word, PDF, HTML et PPT éditables et traçables.

## Installation

```bash
dsh plugin --profile <profile> add dsh-deliverables
```

- **Compatibilité** : DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` (adapté au mode PTC par défaut de `0.4.1-alpha.1`), Node.js `^24.22.3 || >=26.13.1`, zéro dépendance d'exécution.
- **Dépendance `office` de l'hôte** : La génération XLSX / Word / PDF / PPT nécessite l'activation de `office` côté hôte ; sinon, repli propre vers Markdown / CSV.

## Compétences et commandes

Pack de compétences uniquement (sans Web UI dédiée ni outil supplémentaire) enregistrant 2 compétences et 1 commande :

| Composant | Nom | Rôle |
| --- | --- | --- |
| Skill | `fin-deliver` | Met en forme les dossiers financiers en XLSX / Word / PDF éditables avec sources et empreintes. |
| Skill | `research-deliver` | Met en forme les rapports d'étude en HTML / Word / PPT en préservant statuts de vérification et citations. |
| Command | `/deliver` | Lance la mise en forme et les contrôles pré-livraison dans une session `Standard`. |

## Utilisation typique

1. **Livrables de recherche** : Exécutez `/deliver` en session `Standard` pour convertir `samples/report-input.md` en Word ou PPT.
2. **Dossiers financiers** : Transformez `samples/workpaper-input.json` en classeur XLSX de clôture avec recalcul des formules.
3. **Repli sûr** : Si `office` est désactivé, génère un Markdown / CSV structuré avec avertissement explicite.

## Configuration

Monté via `cordis.patch.yml` sans clé de configuration supplémentaire. Détails dans [docs/configuration.md](docs/configuration.md).

## Sécurité et confidentialité

- **Compétences uniquement, zéro réseau** : N'ajoute ni outil, ni tâche de fond, ni stockage local, ni appel réseau.
- **Garde-fous d'intégrité** : N'invente ni chiffres ni citations, n'écrase jamais les fichiers sources et ne remplace pas un audit professionnel.

## Documentation et licence

- Fiche marché en chinois : [docs/MARKET-zh.md](docs/MARKET-zh.md) · Fiche en anglais : [docs/MARKET-en.md](docs/MARKET-en.md)
- Configuration : [docs/configuration.md](docs/configuration.md) · Scénario de captures : [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Licence : Apache-2.0 (voir [LICENSE](LICENSE))
