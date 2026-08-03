<p align="center">
  <img src="extension/public/logo.png" alt="logo tatami-a11y" width="120" />
</p>

## Lisez ce README dans votre langue

| Langue | README |
|:---------|:---------|
| 🇺🇸 English | [README.md](https://github.com/chejholloway/tatami-a11y/blob/main/README.md) |
| 🌐 العربية (Arabic) | [README_ar.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_ar.md) |
| 🇧🇷 Português do Brasil (Brazilian Portuguese) | [README_br-pt.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_br-pt.md) |
| 🇨🇳 简体中文 (Simplified Chinese) | [README_cn.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_cn.md) |
| 🇩🇪 Deutsch (German) | [README_de.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_de.md) |
| 🇪🇸 Español (Spanish) | [README_es.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_es.md) |
| 🇫🇷 Français (French) | [README_fr.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_fr.md) |
| 🇯🇵 日本語 (Japanese) | [README_jp.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_jp.md) |
| 🇰🇷 한국어 (Korean) | [README_kr.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_kr.md) |

### 🙏🏽 Crédits de traduction

A special thanks to [Mark Mind](https://www.markmind.dev/) for making these translations possible.

# Extension Chrome tatami-a11y

Une extension Chrome légère qui fournit un panneau d'audit d'accessibilité pour les composants `tatami-a11y`. Elle injecte un scanner dans l'onglet actif, trouve les composants `tatami-a11y`, exécute des vérifications Axe d'accessibilité et affiche des résultats exploitables dans une petite interface popup.

## À quoi sert ce projet

Ce dépôt est l'enveloppe extensible construite autour de la bibliothèque de composants `tatami-a11y`. Ce n'est pas la bibliothèque elle-même. Il fournit plutôt une extension Chrome qui :

- découvre les composants `tatami-a11y` sur la page web actuelle
- exécute des contrôles Axe automatisés sur ces composants
- affiche les violations, les niveaux d'impact et les recommandations WCAG
- génère de petits extraits de correction inline pour les problèmes d'accessibilité courants
- capture les avertissements spécifiques à Tatami depuis `console.warn`
- expose un panneau de liens rapides vers la documentation, Storybook et les démos

L'objectif est d'aider les développeurs à auditer et améliorer l'accessibilité des composants d'interface Tatami via un flux de travail d'extension de navigateur.

## État actuel

- Le projet se trouve à la racine du dépôt.
- Les fichiers source sont dans `extension/`.
- La sortie de build est écrite dans `dist/`.
- `dist/` est volontairement ignoré par git et ne doit pas être suivi.
- L'extension utilise Manifest V3 et un script de service worker en arrière-plan.
- `popup.html` est généré à la racine de `dist/` pour correspondre à la configuration du manifeste.

## Ce qu'il espère accomplir

- Fournir une expérience d'audit sans installation pour les pages de composants Tatami.
- Maintenir le périmètre des permissions minimal avec `activeTab` et l'injection de script à la demande.
- Offrir un flux de travail développeur rapide pour analyser le contenu de la page sans scripts de contenu toujours actifs.
- Mettre en évidence à la fois les problèmes d'accessibilité et les avertissements d'exécution spécifiques à Tatami.
- Aider les équipes à améliorer les composants avec des recommandations de correction ciblées et copiables.

## Installation

Ce dépôt utilise `pnpm`.

```bash
pnpm install
```

Si vous n'avez pas encore installé pnpm, installez-le globalement d'abord :

```bash
npm install -g pnpm
```

## Build

Le processus de build compile TypeScript et bundle les points d'entrée de l'extension.

```bash
pnpm build
```

Cela place les fichiers d'extension dans `dist/`. Le `popup.html` construit est généré dans `dist/popup.html` afin que le manifeste puisse le charger correctement.

## Aperçu

Parce qu'il s'agit d'une extension Chrome, l'aperçu dans le navigateur se fait en chargeant l'extension non empaquetée depuis `dist/`.

1. Exécutez le build :
   ```bash
   pnpm build
   ```
2. Ouvrez Chrome et allez à `chrome://extensions`.
3. Activez le mode développeur.
4. Cliquez sur `Load unpacked` et sélectionnez le dossier `dist/`.

## Tests

Les tests sont implémentés avec Vitest et les helpers de mock d'extension dans `extension/test/`.

Exécutez la suite de tests avec :

```bash
pnpm vitest run --reporter=verbose
```

Si vous souhaitez un mode watch pendant le développement, utilisez :

```bash
pnpm vitest
```

## Fichiers clés du projet

- `package.json` — scripts npm et déclarations de dépendances
- `tsconfig.json` — paramètres de compilation TypeScript
- `vite.config.ts` — configuration de bundle et de sortie
- `extension/manifest.json` — manifeste d'extension Chrome
- `extension/background.ts` — gestionnaire de messages du service worker et logique d'injection
- `extension/popup.ts` — logique UI du popup et comportement runtime
- `extension/scanner.ts` — scanner de page et intégration Axe
- `extension/audit-panel.ts` — logique UI du panneau audit
- `extension/warning-interceptor.ts` — capture des avertissements console
- `extension/quick-links.ts` — fonctionnalité de liens rapides et styles

## Structure du répertoire

```text
.
├── .gitignore
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── tsconfig.json
├── vite.config.ts
├── vitest.config.ts
├── extension/
│   ├── manifest.json
│   ├── background.ts
│   ├── popup.html
│   ├── popup.ts
│   ├── scanner.ts
│   ├── audit-panel.ts
│   ├── audit-panel.css
│   ├── snippet-generator.ts
│   ├── warning-interceptor.ts
│   ├── quick-links.ts
│   └── public/
│       └── icons/
├── README.md
├── README_ar.md
├── README_br-pt.md
├── README_cn.md
├── README_de.md
├── README_es.md
├── README_fr.md
├── README_jp.md
└── README_kr.md
```

## Contribution

### Corriger des bugs

1. Installez les dépendances avec `pnpm install`.
2. Apportez votre modification dans `extension/` ou la configuration racine.
3. Exécutez les tests pertinents :
   - `pnpm vitest run --reporter=verbose`
4. Construisez pour vérifier l'emplacement de sortie et l'alignement du manifeste :
   - `pnpm build`
5. Si vous modifiez le manifeste ou les entrées de build, confirmez que `dist/popup.html` existe et est référencé dans `extension/manifest.json`.

### Ajouter des fonctionnalités

- Gardez le modèle d'autorisation de l'extension Chrome minimal.
- Privilégiez l'injection de scripts à la demande aux scripts de contenu toujours actifs.
- Si vous ajoutez de nouvelles ressources accessibles via le web, mettez à jour `extension/manifest.json` et assurez-vous qu'elles sont compilées dans `dist/`.
- Évitez de suivre les fichiers générés dans git ; ne committez que le code source et la configuration.

### Style de code

- Suivez le style TypeScript / ESM existant à la racine et dans `extension/`.
- Conservez les noms d'API exportés stables s'ils sont utilisés par des tests ou des imports de service worker.
- Importez explicitement les modules à effets secondaires lorsque le graphe Vite l'exige.

## Notes pour les mainteneurs

- `dist/` est délibérément ignoré et ne doit pas être commit.
- L'extension utilise un dépôt de niveau racine, pas un dépôt git imbriqué dans `extension/`.
- Si vous devez régénérer l'extension pour des tests locaux dans Chrome, utilisez `pnpm build` et chargez `dist/` comme extension non empaquetée.
- Le manifeste est configuré pour Manifest V3 et utilise `service_worker`.

## Idées d'amélioration

- Ajoutez des scripts `pnpm test` ou `pnpm lint` pour simplifier les flux de travail courants.
- Ajoutez un README dédié ou une documentation pour le processus de build et de chargement de l'extension.
- Ajoutez des tests de bout en bout réels pour l'extension Chrome avec Playwright ou Puppeteer.
- Ajoutez des rapports de couverture pour Vitest et maintenez des seuils de couverture.
- Améliorez l'UX du popup pour les résultats d'audit d'accessibilité et le retour de copie de snippets.

---

Si vous le souhaitez, je peux aussi aider à rédiger un `CONTRIBUTING.md` plus petit ou un modèle d'issue/PR pour ce dépôt.
