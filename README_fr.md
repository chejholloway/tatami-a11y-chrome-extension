<p align="center">
  <img src="extension/public/logo.png" alt="logo tatami-a11y" width="120" />
</p>

## Lisez ce README dans votre langue

| Langue                                        | README                             |
| :-------------------------------------------- | :--------------------------------- |
| 🇺🇸 English                                    | [README.md](README.md)             |
| 🌐 العربية (Arabic)                           | [README_ar.md](README_ar.md)       |
| 🇧🇷 Português do Brasil (Brazilian Portuguese) | [README_br-pt.md](README_br-pt.md) |
| 🇨🇳 简体中文 (Simplified Chinese)              | [README_cn.md](README_cn.md)       |
| 🇩🇪 Deutsch (German)                           | [README_de.md](README_de.md)       |
| 🇪🇸 Español (Spanish)                          | [README_es.md](README_es.md)       |
| 🇫🇷 Français (French)                          | [README_fr.md](README_fr.md)       |
| 🇯🇵 日本語 (Japanese)                          | [README_jp.md](README_jp.md)       |
| 🇰🇷 한국어 (Korean)                            | [README_kr.md](README_kr.md)       |

### 🙏🏽 Crédits de traduction

Un remerciement spécial à [Mark Mind](https://www.markmind.dev/) pour avoir rendu ces traductions possibles.

# Extension Chrome tatami-a11y

Une extension Chrome qui fournit un audit d'accessibilité pour les composants `tatami-a11y`. Elle scanne l'onglet actif pour les composants tatami-a11y, exécute des vérifications d'accessibilité automatisées avec Axe, et affiche les résultats avec des extraits de code corrigeables dans une interface popup.

## Ce qu'elle fait

Cette extension enveloppe la bibliothèque de composants `tatami-a11y` comme une extension de navigateur. Lorsque vous cliquez sur l'icône de l'extension sur une page qui utilise des composants tatami-a11y, elle :

- Découvre les composants tatami-a11y par leur attribut `data-tatami-component`
- Exécute des vérifications d'accessibilité Axe contre chaque composant en utilisant les règles WCAG 2.1 AA/AAA et les meilleures pratiques
- Affiche les violations avec des niveaux d'impact (critique, sérieux, modéré, mineur) et les recommandations WCAG
- Génère des extraits de code copiables pour corriger les problèmes d'accessibilité courants
- Capture les avertissements de console spécifiques à tatami dans un panneau dédié
- Fournit des liens rapides vers la documentation, Storybook et les sites de démonstration

**[USAGE_fr.md](USAGE_fr.md)** — Guide du développeur pour l'utilisation de l'extension

## État actuel

**Fonctionnalités entièrement implémentées :**

- Scanner de page avec intégration Axe-core (WCAG 2.1 AA/AAA + meilleures pratiques)
- Panneau d'audit UI avec escapeHtml assainissement, gestion du focus et support du mouvement réduit
- Générateur d'extraits avec des modèles de correction pour 10+ types de violations courantes
- Intercepteur d'avertissements de console pour les avertissements spécifiques à tatami (mis en tampon à 100 éléments)
- Panneau de liens rapides avec des liens vers la documentation, Storybook, démos, GitHub et npm

**Couverture des tests :**

- 145 tests unitaires/d'intégration (143 réussis, 2 échouant dans le gestionnaire d'avertissements popup)
- 14 tests E2E utilisant Playwright (12 réussis, 2 instables dus à la détection d'ID d'extension)
- Compilation TypeScript : propre (sans erreurs)
- Système de build : Vite + TypeScript, sortie vers `dist/`

**Modèle de permissions :**

- Utilise uniquement les permissions `activeTab` + `scripting`
- Injection à la demande via déclenchement popup (pas de scripts de contenu toujours actifs)
- Aucune permission d'hôte (l'utilisateur doit ouvrir explicitement le popup pour scanner)

**Limitations connues :**

- Les tests E2E ont des échecs intermittents dans la détection d'ID d'extension
- Aucune Politique de Sécurité du Contenu définie dans le manifeste
- Aucun document de politique de confidentialité (requis pour Chrome Web Store)
- Non testé sur les navigateurs Chromium non-Chrome (Edge, Brave, etc.)
- Limite d'avertissements codée en dur à 50 dans popup, 100 dans l'intercepteur

## Installation

Ce dépôt utilise `pnpm`.

```bash
pnpm install
```

Si vous n'avez pas encore pnpm installé, installez-le d'abord globalement :

```bash
npm install -g pnpm
```

## Build

Le processus de build compile TypeScript et regroupe les points d'entrée de l'extension.

```bash
pnpm build
```

Ceci génère les fichiers de l'extension dans `dist/`. Le `popup.html` construit est émis dans `dist/extension/popup.html` pour correspondre à la configuration du manifeste.

## Aperçu

Comme c'est une extension Chrome, l'aperçu dans le navigateur se fait en chargeant l'extension décompressée depuis `dist/`.

1. Exécutez le build :
   ```bash
   pnpm build
   ```
2. Ouvrez Chrome et allez sur `chrome://extensions`.
3. Activez le mode développeur.
4. Cliquez sur `Load unpacked` et sélectionnez le dossier `dist/`.

## Tests

Exécutez la suite de tests unitaires et d'intégration :

```bash
pnpm test
```

Exécutez les tests E2E avec Playwright :

```bash
pnpm e2e
```

Vérification des types sans build :

```bash
pnpm typecheck
```

Lint du codebase :

```bash
pnpm lint
```

## Fichiers clés du projet

- `package.json` — scripts npm et déclarations de dépendances
- `tsconfig.json` — paramètres de compilation TypeScript
- `vite.config.ts` — configuration de regroupement et de sortie
- `extension/manifest.json` — manifeste d'extension Chrome (Manifest V3)
- `extension/background.ts` — gestionnaire de messages service worker et logique d'injection
- `extension/popup.ts` — UI popup et comportement d'exécution
- `extension/scanner.ts` — scanner de page et intégration Axe
- `extension/audit-panel.ts` — logique UI du panneau d'audit
- `extension/snippet-generator.ts` — génération d'extraits de correction
- `extension/warning-interceptor.ts` — capture d'avertissements de console
- `extension/quick-links.ts` — fonctionnalité et styles de liens rapides

## Structure des répertoires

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
│   ├── test/
│   │   ├── setup.ts
│   │   ├── *.test.ts (tests unitaires/d'intégration)
│   │   └── e2e/ (tests Playwright)
│   └── public/
│       └── icons/ (16, 32, 48, 128 px)
├── README.md (et 8 traductions)
└── dist/ (sortie de build, ignorée par git)
```

## Contribuer

### Corriger des bugs

1. Installez les dépendances avec `pnpm install`.
2. Faites votre changement de code dans `extension/` ou la config racine.
3. Exécutez les tests : `pnpm test` et `pnpm typecheck`.
4. Build pour vérifier : `pnpm build`.
5. Chargez l'extension décompressée depuis `dist/` pour les tests manuels.

### Ajouter des fonctionnalités

- Gardez le périmètre des permissions minimal (préférez `activeTab` sur des permissions plus larges).
- Utilisez l'injection de scripts à la demande plutôt que des scripts de contenu toujours actifs.
- Si vous ajoutez des ressources web accessibles, mettez à jour `extension/manifest.json`.
- Ajoutez des tests pour la nouvelle fonctionnalité (unitaire/d'intégration et E2E le cas échéant).
- Assurez-vous que tout contenu dérivé de l'utilisateur est assaini avec `escapeHtml` avant le rendu.

### Style de code

- Suivez le style TypeScript / ESM existant.
- Gardez les noms d'API exportés stables s'ils sont utilisés par des tests ou le service worker.
- Utilisez `escapeHtml` pour tout contenu dérivé de la page utilisateur qui est rendu dans l'UI de l'extension.

## Considérations de sécurité

- Toutes les chaînes dérivées de la page utilisateur (sélecteurs, valeurs d'attributs, contenu texte) sont assainies via `escapeHtml` avant le rendu dans popup.ts, audit-panel.ts et quick-links.ts
- Les échecs Axe-core sont capturés et retournent des tableaux vides plutôt que de lancer
- Le modèle de permissions est minimal : seulement `activeTab` + `scripting`
- Aucune donnée n'est envoyée à des serveurs externes ; tout le traitement est local
- **Manquant :** Une Politique de Sécurité du Contenu doit être ajoutée à manifest.json avant la soumission au store

## Notes pour les mainteneurs

- `dist/` est délibérément ignoré par git et ne doit jamais être commité.
- L'extension utilise Manifest V3 avec un script de service worker en arrière-plan.
- Les tests E2E utilisent Chromium de Playwright ; ils peuvent être instables en raison du timing de détection d'ID d'extension.
- L'extension est testée spécifiquement contre Chrome ; d'autres navigateurs Chromium ne sont pas testés.

## Problèmes connus

- 2 tests unitaires dans popup.test.ts échouent en raison de cas extrêmes de gestion d'avertissements (discordances de longueur de tableau attendue)
- 2 tests E2E échouent intermittemment en raison de problèmes de détection d'ID d'extension dans Playwright
- Aucun document de politique de confidentialité (requis pour la soumission Chrome Web Store)
- Aucune Politique de Sécurité du Contenu définie dans manifest.json
- Les limites codées en dur (50 avertissements dans popup, 100 dans l'intercepteur) devraient être configurables
- Aucun CONTRIBUTING.md ou modèles d'issues/PR
- Aucun seuil de couverture appliqué dans CI
- Aucun processus de versionnement/changelog défini
- La gestion de désinstallation/mise à jour n'est pas considérée
- La compatibilité entre navigateurs (Edge, Brave, etc.) n'est pas testée

## Liste de contrôle de préparation à la production

**Bloqueurs (doit corriger avant la soumission au store) :**

- Ajouter un document de politique de confidentialité
- Ajouter une Politique de Sécurité du Contenu à manifest.json
- Corriger 2 tests unitaires échouants dans popup.test.ts (gestion des avertissements)
- Corriger l'instabilité des tests E2E (détection d'ID d'extension)
- Ajouter CONTRIBUTING.md ou section de contribution
- Ajouter des modèles d'issues/PR

**Bon à avoir (améliorent la qualité mais ne bloquent pas) :**

- Rendre les limites d'avertissements configurables
- Appliquer un seuil de couverture dans CI
- Définir un processus de versionnement/changelog
- Tester sur Edge/Brave/autres navigateurs Chromium
- Considérer la gestion de désinstallation/mise à jour
- Ajouter un script de lint à package.json (existe déjà mais non documenté)
- Améliorer l'UX popup pour les résultats d'audit d'accessibilité
- Ajouter une couverture E2E plus complète

---

⚠️ **Note de traduction :** Cette traduction a été mise à jour structurellement pour correspondre à la nouvelle version en anglais, mais la précision technique des nouvelles sections n'a pas été vérifiée par des locuteurs natifs. Une révision est recommandée avant de s'appuyer entièrement sur cette traduction pour des décisions techniques.

Cette extension est activement maintenue. Les contributions sont les bienvenues, en particulier pour les bloqueurs de préparation à la production listés ci-dessus.
