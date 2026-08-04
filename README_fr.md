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

Une extension Chrome qui fournit un audit d'accessibilité pour les composants `tatami-a11y`. Elle scanne l'onglet actif pour les composants tatami-a11y, exécute des vérifications d'accessibilité automatisées avec Axe, et affiche les résultats avec des extraits de code corrigeables.

L'extension offre deux interfaces : un panneau **DevTools** (principal, pour les workflows de développement actifs) et une **popup** (secondaire, pour les scans rapides ponctuels). Pour la visite guidée complète, voir [USAGE.md](USAGE.md).

## Ce qu'elle fait

Quand vous ouvrez le panneau DevTools ou cliquez sur l'icône de l'extension sur une page qui utilise des composants tatami-a11y, l'extension :

- Découvre les composants tatami-a11y par leur attribut `data-tatami-component`
- Exécute des vérifications d'accessibilité Axe contre chaque composant en utilisant les règles WCAG 2.1 AA/AAA et les meilleures pratiques
- Audite sa propre interface contre WCAG 2.2 AA (voir [WCAG-2.2-AA-AUDIT-REPORT.md](WCAG-2.2-AA-AUDIT-REPORT.md))
- Affiche les violations avec des niveaux d'impact (critique, sérieux, modéré, mineur) et les recommandations WCAG
- Génère des extraits de code copiables pour corriger les problèmes d'accessibilité courants
- Capture les avertissements de console spécifiques à tatami dans un panneau dédié
- Fournit des liens rapides vers la documentation, Storybook et les sites de démonstration

## État actuel

**[USAGE.md](USAGE.md)** — Guide du développeur pour l'utilisation de l'extension

**Fonctionnalités entièrement implémentées :**

- Panneau d'audit DevTools avec interface JetBrains Mono Nerd Font
- Interface d'accès rapide popup pour les scans rapides de pages simples
- Scanner de page avec intégration Axe-core (WCAG 2.1 AA/AAA + meilleures pratiques)
- UI du panneau d'audit avec assainissement escapeHtml, gestion du focus et support du mouvement réduit
- Générateur d'extraits avec des modèles de correction pour 10+ types de violations courantes
- Intercepteur d'avertissements de console pour les avertissements spécifiques à tatami (mis en tampon à 100 éléments)
- Panneau de liens rapides avec des liens vers la documentation, Storybook, démos, GitHub et npm
- Audit WCAG 2.2 AA de l'interface propre de l'extension (popup + panneau d'audit) — vérifié propre

**Couverture des tests :**

- 145 tests unitaires/d'intégration (tous réussis)
- 14 tests E2E utilisant Playwright (tous réussis)
- Compilation TypeScript : propre (sans erreurs)
- Système de build : Vite + TypeScript, sortie vers `dist/`
- CI : tous les jobs verts sur `main` (lint, typecheck, tests unitaires, E2E, vérification des dépendances, validation du manifeste)

**Modèle de permissions :**

- Utilise uniquement les permissions `activeTab` + `scripting`
- Injection à la demande via déclenchement popup/panneau (pas de scripts de contenu toujours actifs)
- Aucune permission d'hôte (l'utilisateur doit ouvrir explicitement le popup ou le panneau pour scanner)

**Limitations connues :**

- Non testé sur les navigateurs Chromium non-Chrome (Edge, Brave, etc.)
- Limite d'avertissements codée en dur à 50 dans popup, 100 dans l'intercepteur
- Aucun seuil de couverture appliqué dans CI

## Politique de confidentialité

Cette extension traite toutes les données localement dans votre navigateur. Aucune donnée n'est transmise à des serveurs externes. Voir [PRIVACY.md](PRIVACY.md) pour plus de détails.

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
- `extension/background.ts` — gestionnaire de messages du service worker et logique d'injection
- `extension/popup.ts` — UI popup et comportement d'exécution
- `extension/panel.ts` — UI du panneau d'audit DevTools et comportement d'exécution
- `extension/devtools.html` — page d'enregistrement du panneau DevTools
- `extension/scanner.ts` — scanner de page et intégration Axe
- `extension/audit-panel.ts` — logique UI du panneau d'audit injectable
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
│   ├── devtools.html
│   ├── devtools.ts
│   ├── popup.html
│   ├── popup.ts
│   ├── panel.html
│   ├── panel.ts
│   ├── scanner.ts
│   ├── audit-panel.ts
│   ├── audit-panel.css
│   ├── snippet-generator.ts
│   ├── warning-interceptor.ts
│   ├── quick-links.ts
│   ├── public/
│   │   ├── logo.png
│   │   ├── favicon.ico
│   │   ├── fonts/ (JetBrains Mono Nerd Font)
│   │   └── icons/ (16, 32, 48, 128 px)
│   ├── test/
│   │   ├── setup.ts
│   │   ├── *.test.ts (tests unitaires/d'intégration)
│   │   └── e2e/ (tests Playwright)
│   └── dist/ (sortie de build, ignorée par git)
├── README.md (et 8 traductions)
├── USAGE.md (et 8 traductions)
├── PRIVACY.md
├── CONTRIBUTING.md
└── WCAG-2.2-AA-AUDIT-REPORT.md
```

## Contribuer

Voir [CONTRIBUTING.md](CONTRIBUTING.md) pour la configuration de développement, les directives de codage et les instructions de test.

## Considérations de sécurité

- Toutes les chaînes dérivées de la page utilisateur (sélecteurs, valeurs d'attributs, contenu texte) sont assainies via `escapeHtml` avant le rendu dans popup.ts, audit-panel.ts et quick-links.ts
- Les échecs Axe-core sont capturés et retournent des tableaux vides plutôt que de lancer
- Le modèle de permissions est minimal : seulement `activeTab` + `scripting`
- Aucune donnée n'est envoyée à des serveurs externes ; tout le traitement est local
- La Politique de Sécurité du Contenu est définie dans `manifest.json` pour les pages de l'extension

## Notes pour les mainteneurs

- `dist/` est délibérément ignoré par git et ne doit jamais être commité.
- L'extension utilise Manifest V3 avec un script de service worker en arrière-plan.
- Les tests E2E s'exécutent en headless avec le Chromium de Playwright et sont stables en CI.
- L'extension est testée spécifiquement contre Chrome ; d'autres navigateurs Chromium ne sont pas testés.

## Problèmes connus

- Les limites codées en dur (50 avertissements dans popup, 100 dans l'intercepteur) devraient être configurables
- Aucun seuil de couverture appliqué dans CI
- Aucun processus de versionnement/changelog défini
- La gestion de désinstallation/mise à jour n'est pas considérée
- La compatibilité entre navigateurs (Edge, Brave, etc.) n'est pas testée

## Liste de contrôle de préparation à la production

**Bloqueurs (doit corriger avant la soumission au store) :**

- Tester sur les navigateurs Chromium non-Chrome (Edge, Brave, etc.)
- Définir un processus de versionnement/changelog
- Ajouter la gestion de désinstallation/mise à jour

**Bon à avoir (améliorent la qualité mais ne bloquent pas) :**

- Rendre les limites d'avertissements configurables
- Ajouter l'application d'un seuil de couverture dans CI
- Améliorer l'UX popup pour les résultats d'audit d'accessibilité
- Ajouter une couverture E2E plus complète

---

Cette extension est activement maintenue. Les contributions sont les bienvenues, en particulier pour les bloqueurs de préparation à la production listés ci-dessus.
