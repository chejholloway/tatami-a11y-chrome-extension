<p align="center">
  <img src="../../extension/public/logo.png" alt="logo tatami-a11y" width="120" />
</p>

## Lisez ce README dans votre langue

| Language                                      | README                               |
| :-------------------------------------------- | :----------------------------------- |
| 🇺🇸 English                                    | [README.md](../../../README.md)      |
| 🌐 العربية (Arabic)                           | [README_ar.md](./README_ar.md)       |
| 🇧🇷 Português do Brasil (Brazilian Portuguese) | [README_br-pt.md](./README_br-pt.md) |
| 🇨🇳 简体中文 (Simplified Chinese)              | [README_cn.md](./README_cn.md)       |
| 🇩🇪 Deutsch (German)                           | [README_de.md](./README_de.md)       |
| 🇪🇸 Español (Spanish)                          | [README_es.md](./README_es.md)       |
| 🇫🇷 Français (French)                          | [README_fr.md](./README_fr.md)       |
| 🇯🇵 日本語 (Japanese)                          | [README_jp.md](./README_jp.md)       |
| 🇰🇷 한국어 (Korean)                            | [README_kr.md](./README_kr.md)       |

### 🙏🏽 Crédits de traduction

Un remerciement spécial à [Mark Mind](https://www.markmind.dev/) pour avoir rendu ces traductions possibles.

# Extension Chrome tatami-a11y

Une extension Chrome qui audite les composants [tatami-a11y](https://github.com/chejholloway/tatami-a11y) pour les problèmes d'accessibilité. Elle scanne l'onglet actif à la recherche de composants `tatami-a11y`, exécute des vérifications Axe automatisées et affiche les résultats avec des extraits de code correctifs actionnables — via un panneau DevTools ou une popup, selon ce qui correspond le mieux à votre façon de travailler.

## ⚠️ Avant d'installer : cela nécessite une version de `tatami-a11y` qui n'a pas encore été publiée

Le scanner trouve les composants en cherchant un attribut
`data-tatami-component` sur la page. **Cet attribut n'existe pas dans le
`tatami-a11y` (1.2.0) actuellement publié.** Jusqu'à ce qu'une version de la
bibliothèque principale l'ajoute, cette extension ne trouvera aucun composant
sur une page réelle exécutant le paquet publié — tout le reste (le panneau,
la popup, l'interface d'audit, le générateur d'extraits) fonctionne, mais
l'étape de détection proprement dite n'a encore rien à détecter.

C'est la seule vraie chose qui sépare « construit et testé » de
« utile sur un vrai site ». Ce travail est en cours en tant que changement
séparé et explicitement revu de la bibliothèque principale — voir
`DATA_ATTR_PROPOSAL.md` dès qu'il existe, ou l'issue de suivi du projet.

## Ce qu'elle fait

Quand vous ouvrez le panneau DevTools ou cliquez sur l'icône de l'extension
sur une page qui utilise des composants `tatami-a11y`, l'extension :

- Découvre les composants `tatami-a11y` via `data-tatami-component` (en attendant la version principale ci-dessus)
- Exécute des vérifications Axe contre chaque composant en utilisant les règles WCAG 2.1 AA/AAA et les meilleures pratiques
- Affiche les violations avec les niveaux d'impact et les recommandations WCAG
- Génère des extraits de code copiables pour les violations courantes
- Capture les avertissements de console spécifiques à `tatami-a11y` dans un panneau dédié
- Fournit des liens rapides vers la documentation, Storybook et les sites de démonstration

Pour la visite guidée complète, voir [USAGE.md](../../../USAGE.md).

## État actuel

**Interfaces :** un panneau DevTools (principal) et une popup (secondaire, pour un scan rapide ponctuel). Les deux partagent la même logique de scan/audit.

**Implémenté et testé :**

- Scanner de page avec intégration Axe-core
- Panneau d'audit avec rendu assaini, gestion du focus et prise en charge du mouvement réduit
- Générateur d'extraits couvrant 10+ types de violations courantes
- Intercepteur d'avertissements de console (mis en tampon à 100 éléments)
- Tableau de bord de liens rapides
- L'interface propre de l'extension audité contre WCAG 2.2 AA — voir `WCAG-2.2-AA-AUDIT-REPORT.md`
- 145 tests unitaires/d'intégration, 14 tests E2E, tous réussis ; CI vert sur `main`

**Modèle de permissions :** uniquement `activeTab` + `scripting`. Injection à la demande via le déclencheur popup ou panneau — pas de scripts de contenu toujours actifs, pas de permissions d'hôte.

**Limitations connues, énoncées clairement :**

- Nécessite une mise à jour non publiée de la bibliothèque principale `tatami-a11y` (`data-tatami-component`) pour détecter réellement les composants — voir l'avertissement ci-dessus
- Testé spécifiquement contre Chrome ; les autres navigateurs Chromium (Edge, Brave) n'ont pas été essayés
- Les limites du tampon d'avertissements (50 dans la popup, 100 dans l'intercepteur) sont codées en dur, non configurables
- Aucun seuil de couverture appliqué dans CI

## Confidentialité

Tout le traitement se fait localement dans votre navigateur. Rien n'est transmis où que ce soit. Voir [PRIVACY.md](../../../PRIVACY.md).

## Installation

```bash
pnpm install
```

Si vous n'avez pas pnpm : `npm install -g pnpm`

## Build

```bash
pnpm build
```

Génère la sortie dans `dist/`.

## Aperçu

1. `pnpm build`
2. Chrome → `chrome://extensions`
3. Activez le mode développeur
4. Load unpacked → sélectionnez `dist/`

## Tests

```bash
pnpm test        # unitaire/intégration
pnpm e2e          # Playwright E2E
pnpm typecheck
pnpm lint
```

## Fichiers clés du projet

- `extension/manifest.json` — manifeste MV3
- `extension/background.ts` — service worker, gestion des messages, injection
- `extension/popup.ts` / `extension/panel.ts` — les deux interfaces
- `extension/scanner.ts` — scanner + intégration Axe
- `extension/audit-panel.ts` — logique de l'interface d'audit
- `extension/snippet-generator.ts`, `extension/warning-interceptor.ts`, `extension/quick-links.ts`
- `CHANGELOG.md` — historique des versions (Keep a Changelog, Versioning sémantique)

## Contribuer

Voir [CONTRIBUTING.md](../../../CONTRIBUTING.md).

## Sécurité

- Tout le contenu dérivé de la page utilisateur est assaini via `escapeHtml` avant le rendu
- Les échecs d'Axe-core sont capturés, pas lancés
- Modèle de permissions minimal ; aucune transmission de données externe
- CSP définie pour les pages de l'extension dans `manifest.json`

---

Cette extension est activement maintenue. Les contributions sont les bienvenues.
