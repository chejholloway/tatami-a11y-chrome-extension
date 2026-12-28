# Guide d'Utilisation de l'Extension tatami-a11y pour Chrome

Ce guide explique comment utiliser l'extension tatami-a11y pour Chrome pour auditer l'accessibilité des composants tatami-a11y dans vos applications web.

## Installation de l'Extension pour Utilisation Locale

L'extension peut être chargée en tant qu'extension décompressée dans Chrome pour le développement et les tests locaux. Consultez la [section Preview de README.md](../../../README.md#preview) pour les étapes d'installation détaillées.

Résumé rapide :

1. Compiler l'extension : `pnpm build`
2. Ouvrez Chrome et naviguez vers `chrome://extensions`
3. Activez le mode développeur
4. Cliquez sur "Charger l'extension non empaquetée" et sélectionnez le dossier `dist/extension/`

## Choisir Entre Popup et Panneau DevTools

L'extension fournit deux points d'entrée pour l'audit d'accessibilité :

### Popup

- **Quand utiliser :** Scans rapides sur une seule page, lorsque vous n'avez pas DevTools ouvert
- **Comment y accéder :** Cliquez sur l'icône de l'extension dans la barre d'outils Chrome
- **Idéal pour :** Vérifications occasionnelles, audits rapides, utilisateurs qui préfèrent une interface plus simple

### Panneau DevTools

- **Quand utiliser :** Pendant le développement actif lorsque vous avez déjà DevTools ouvert
- **Comment y accéder :** Ouvrez Chrome DevTools (F12 ou Cmd+Option+I), puis cherchez le panneau "tatami-a11y Audit" dans la barre latérale DevTools
- **Idéal pour :** Flux de travail de développement, scans répétés pendant l'itération des composants, lorsque vous êtes déjà en débogage

Les deux interfaces accèdent à la même logique de scan sous-jacente et partagent la détection des composants, donc les résultats sont cohérents quel que soit celui que vous utilisez.

## Déclencher un Scan et Lire les Résultats

### Déclencher un Scan

**Depuis le Popup :**

1. Naviguez vers une page avec des composants tatami-a11y
2. Cliquez sur l'icône de l'extension pour ouvrir le popup
3. Le scan s'exécute automatiquement à l'ouverture du popup

**Depuis le Panneau DevTools :**

1. Ouvrez Chrome DevTools sur une page avec des composants tatami-a11y
2. Sélectionnez le panneau "tatami-a11y Audit" dans la barre latérale
3. Cliquez sur le bouton "Scan Page"

### Comprendre les Résultats du Scan

Les résultats sont organisés par composant, montrant chaque composant tatami-a11y trouvé sur la page avec ses violations d'accessibilité.

**Niveaux d'Impact :**

- **Critique (Critical) :** Problèmes urgents qui bloquent l'accès pour les utilisateurs handicapés
- **Sérieux (Serious) :** Barrières d'accessibilité significatives
- **Modéré (Moderate) :** Moins sévère mais toujours problématique
- **Mineur (Minor) :** Problèmes d'accessibilité cosmétiques ou mineurs

**Affichage du Composant :**
Chaque composant affiche :

- Nom du composant (ex : "accordion", "button", "dialog")
- Nombre de violations (codé par couleur par sévérité)
- Détails des violations avec descriptions

**Détails de Violation :**
Chaque violation inclut :

- Badge d'impact (critical/serious/moderate/minor)
- Description du problème d'accessibilité
- Texte d'aide expliquant le problème
- Lien de référence WCAG (vers la documentation officielle WCAG)
- Boutons d'action : "Copy Fix" et "Inspect"

## Utiliser les Snippets de Correction Générés

L'extension génère des extraits de code pour corriger les problèmes d'accessibilité courants.

**Pour utiliser un snippet de correction :**

1. Trouvez une violation dans les résultats du scan
2. Cliquez sur le bouton "Copy Fix"
3. Le texte du bouton change temporairement en "Copied!"
4. Collez le snippet dans votre code
5. Adaptez le snippet à votre implémentation spécifique du composant

**Exemple :**
Pour une violation de contraste de couleur, le snippet fournit :

```javascript
// Fix for: color-contrast (critical)
// Ensure foreground/background contrast >= 4.5:1 (AA) or 7:1 (AAA)
// Adjust colors to meet requirements

// Example - darken text on light background:
element.style.color = "#1a1a1a"; // Dark text
element.style.backgroundColor = "#fff"; // White background
```

Le snippet inclut l'exigence WCAG spécifique et des exemples de corrections que vous pouvez adapter à votre code.

## Panneau d'Avertissements de Console

L'extension inclut un intercepteur d'avertissements de console qui capture les avertissements spécifiques à tatami-a11y.

**Ce qu'il capture :**

- Avertissements spécifiquement des composants tatami-a11y
- Avertissements du développeur sur les problèmes d'accessibilité
- Problèmes d'initialisation des composants

**Pourquoi c'est différent des résultats du scan Axe :**

- Les résultats du scan Axe détectent les problèmes d'accessibilité structurels (étiquettes manquantes, pièges au clavier, etc.)
- Les avertissements de console capturent les messages spécifiques du développeur tatami et les problèmes de composants
- Utilisez les deux ensemble pour un débogage complet

**Lire les avertissements de console :**

- Les avertissements apparaissent dans la section "Console Warnings" du popup/panneau
- Chaque avertissement affiche le message, la source et l'horodatage
- Aide à identifier les problèmes au niveau du composant qu'Axe pourrait manquer

## Tableau de Bord Liens Rapides

L'extension fournit un accès rapide aux ressources tatami-a11y dans le pied de page du popup et du panneau.

**Liens disponibles :**

- **Storybook :** Exemples de composants interactifs et documentation
- **Docs :** Documentation complète de l'API et guides d'utilisation
- **Demo :** Site de démonstration en direct montrant les composants tatami-a11y
- **Astro Demo :** Exemple d'intégration avec le framework Astro
- **Privacy :** Politique de confidentialité pour l'extension

Ces liens vous aident à référencer rapidement la documentation pendant le débogage des problèmes d'accessibilité.

## Exemple Complet

Parcourons un scénario réaliste : corriger un problème d'accessibilité dans un composant de dialogue.

**Scénario :** Vous avez un composant de dialogue qui échoue aux vérifications d'accessibilité en raison d'un mauvais contraste de couleur.

**Étape 1 : Compiler et charger l'extension**

```bash
pnpm build
# Load dist/extension/ as unpacked extension in Chrome
```

**Étape 2 : Ouvrez votre application**
Naviguez vers la page avec votre composant de dialogue dans Chrome.

**Étape 3 : Exécuter le scan**

- Cliquez sur l'icône de l'extension pour ouvrir le popup
- Le scan s'exécute automatiquement

**Étape 4 : Lire les résultats**
Vous voyez :

- Composant : "dialog" avec 1 violation
- Impact : "critical"
- Description : "Elements must have sufficient color contrast"
- Texte d'aide explique l'exigence de ratio de contraste 4.5:1

**Étape 5 : Obtenir la correction**

- Cliquez sur "Copy Fix" sur la violation
- Le snippet affiche :

```javascript
// Fix for: color-contrast (critical)
// Ensure foreground/background contrast >= 4.5:1 (AA) or 7:1 (AAA)
element.style.color = "#1a1a1a";
element.style.backgroundColor = "#fff";
```

**Étape 6 : Appliquer la correction**

- Mettez à jour le CSS de votre composant de dialogue pour utiliser les couleurs suggérées
- Assurez-vous que votre texte et votre arrière-plan respectent l'exigence de contraste

**Étape 7 : Vérifier la correction**

- Rechargez votre application
- Rouvrez le popup de l'extension
- Le composant de dialogue affiche maintenant "0 violations"

**Étape 8 : Vérifier les avertissements de console**

- Consultez la section "Console Warnings" pour tout problème spécifique à tatami
- Aucun avertissement lié à votre composant de dialogue

**Résultat :** Votre composant de dialogue passe maintenant les vérifications d'accessibilité avec un contraste de couleur approprié.

## Conseils pour une Utilisation Efficace

1. **Scan fréquent :** Exécutez des scans pendant le développement, pas seulement avant le déploiement
2. **Commencez avec critique/sérieux :** Priorisez la correction des violations à fort impact d'abord
3. **Utilisez les deux interfaces :** Utilisez le panneau DevTools pendant le développement, le popup pour les vérifications rapides
4. **Vérifiez les avertissements de console :** Consultez les résultats Axe et les avertissements de console pour une couverture complète
5. **Référez-vous à la documentation WCAG :** Utilisez les liens WCAG fournis pour comprendre profondément les exigences
6. **Testez avec des lecteurs d'écran :** L'extension détecte les problèmes de code, mais testez avec une technologie d'assistance réelle

## Dépannage

**L'extension ne se charge pas :**

- Assurez-vous d'avoir exécuté `pnpm build` récemment
- Vérifiez que vous avez sélectionné le dossier `dist/extension/`, pas `dist/`
- Essayez de recharger l'extension depuis chrome://extensions

**Le scan ne trouve aucun composant :**

- Vérifiez que vos composants ont l'attribut `data-tatami-component`
- Vérifiez que la page utilise réellement des composants tatami-a11y
- Assurez-vous d'être sur le bon onglet (l'extension scanne l'onglet actif)

**Les snippets de correction ne fonctionnent pas :**

- Adaptez le snippet à la structure spécifique de votre composant
- Vérifiez que le snippet cible le bon élément
- Vérifiez la spécificité CSS si les styles ne s'appliquent pas

**Les avertissements de console n'apparaissent pas :**

- Assurez-vous que les composants tatami-a11y enregistrent réellement des avertissements
- Vérifiez que l'intercepteur d'avertissements est actif (automatique avec le chargement de l'extension)
- Actualisez la page après avoir chargé l'extension

## Ressources Additionnelles

- [Documentation de l'Extension Chrome](https://developer.chrome.com/docs/extensions/)
- [Directives WCAG 2.1](https://www.w3.org/WAI/WCAG21/quickref/)
- [Documentation Axe](https://www.deque.com/axe/)
- [Documentation tatami-a11y](https://tatami-a11y-docs.surge.sh)
