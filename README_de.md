<p align="center">
  <img src="extension/public/logo.png" alt="tatami-a11y Logo" width="120" />
</p>

## Lies dieses README in deiner Sprache

| Sprache | README |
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

### 🙏🏽 Übersetzungsnachweis

A special thanks to [Mark Mind](https://www.markmind.dev/) for making these translations possible.

# tatami-a11y Chrome-Erweiterung

Eine leichtgewichtige Chrome-Erweiterung, die ein Zugänglichkeits-Audit-Panel für `tatami-a11y`-Komponenten bereitstellt. Sie injiziert einen Scanner in den aktiven Tab, findet `tatami-a11y`-Komponenten, führt Axe-Zugänglichkeitstests durch und zeigt verwertbare Ergebnisse in einer kleinen Popup-Oberfläche an.

## Wofür dieses Projekt ist

Dieses Repository ist der erstellbare Erweiterungs-Wrapper um die `tatami-a11y`-Komponentenbibliothek. Es ist nicht die Bibliothek selbst. Stattdessen liefert es eine Chrome-Erweiterung, die:

- `tatami-a11y`-Komponenten auf der aktuellen Webseite entdeckt
- automatisierte Axe-Checks für diese Komponenten durchführt
- Verstöße, Auswirkungen und WCAG-Anleitungen anzeigt
- kleine Inline-Fix-Snippets für häufige Zugänglichkeitsprobleme generiert
- tatami-spezifische Warnungen aus `console.warn` erfasst
- ein Schnellzugriffs-Panel für Dokumentation, Storybook und Demos bereitstellt

Ziel ist es, Entwicklern zu helfen, die Zugänglichkeit von Tatami UI-Komponenten über einen Browser-Erweiterungs-Workflow zu prüfen und zu verbessern.

## Aktueller Zustand

- Das Projekt befindet sich im Stammverzeichnis des Repositories.
- Quellcodedateien liegen in `extension/`.
- Build-Ausgabe wird in `dist/` geschrieben.
- `dist/` wird bewusst von git ignoriert und sollte nicht verfolgt werden.
- Die Erweiterung verwendet Manifest V3 und einen Service Worker-Hintergrundskript.
- `popup.html` wird in das Stammverzeichnis von `dist/` gebaut, damit die Manifest-Konfiguration übereinstimmt.

## Was es erreichen soll

- Eine Audit-Erfahrung ohne Installation für Tatami-Komponentenseiten bieten.
- Den Berechtigungsumfang mithilfe von `activeTab` und bedarfsgesteuerter Skriptinjektion minimal halten.
- Einen schnellen Entwickler-Workflow anbieten, um Seiteninhalt zu scannen, ohne stets aktive Content-Scripts.
- Sowohl Zugänglichkeitsprobleme als auch tatami-spezifische Laufzeitwarnungen sichtbar machen.
- Teams dabei helfen, Komponenten mit gezielten, kopierbaren Fix-Empfehlungen zu verbessern.

## Installation

Dieses Repository verwendet `pnpm`.

```bash
pnpm install
```

Falls du pnpm noch nicht installiert hast, installiere es zunächst global:

```bash
npm install -g pnpm
```

## Build

Der Build-Prozess kompiliert TypeScript und bündelt die Extension-Einstiegspunkte.

```bash
pnpm build
```

Dies legt die Erweiterungsdateien in `dist/` ab. Die gebaute `popup.html` wird nach `dist/popup.html` ausgegeben, sodass sie im Manifest korrekt geladen wird.

## Vorschau

Da es sich um eine Chrome-Erweiterung handelt, wird die Vorschau im Browser durch Laden der entpackten Erweiterung aus `dist/` durchgeführt.

1. Führe den Build aus:
   ```bash
   pnpm build
   ```
2. Öffne Chrome und gehe zu `chrome://extensions`.
3. Aktiviere den Entwicklermodus.
4. Klicke auf `Load unpacked` und wähle den Ordner `dist/` aus.

## Tests

Tests werden mit Vitest und den Mock-Helpers aus `extension/test/` implementiert.

Führe die Testsuite aus mit:

```bash
pnpm vitest run --reporter=verbose
```

Wenn du einen Watch-Modus während der Entwicklung möchtest, verwende:

```bash
pnpm vitest
```

## Wichtige Projektdateien

- `package.json` — npm-Skripte und Abhängigkeitsdeklarationen
- `tsconfig.json` — TypeScript-Kompilierungseinstellungen
- `vite.config.ts` — Bundle- und Ausgabekonfiguration
- `extension/manifest.json` — Chrome-Erweiterungsmanifest
- `extension/background.ts` — Service Worker-Nachrichtenhandler und Injektionslogik
- `extension/popup.ts` — Popup-UI und Laufzeitverhalten
- `extension/scanner.ts` — Seitenscanner und Axe-Integration
- `extension/audit-panel.ts` — Audit-Panel-UI-Logik
- `extension/warning-interceptor.ts` — Konsolenwarnungs-Erfassung
- `extension/quick-links.ts` — Quick-Links-Funktion und Stile

## Verzeichnisstruktur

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

## Mitwirken

### Fehler beheben

1. Installiere Abhängigkeiten mit `pnpm install`.
2. Nimm deine Codeänderung in `extension/` oder der Root-Konfiguration vor.
3. Führe die relevanten Tests aus:
   - `pnpm vitest run --reporter=verbose`
4. Baue das Projekt, um den Ausgabestandort und die Manifest-Ausrichtung zu überprüfen:
   - `pnpm build`
5. Wenn du das Manifest oder Build-Eingaben änderst, stelle sicher, dass `dist/popup.html` existiert und in `extension/manifest.json` referenziert wird.

### Funktionen hinzufügen

- Halte das Chrome-Erweiterungs-Berechtigungsmodell minimal.
- Bevorzuge bedarfsgesteuerte Skriptinjektion statt dauerhaft aktiver Content-Scripts.
- Wenn du neue webzugängliche Ressourcen hinzufügst, aktualisiere `extension/manifest.json` und stelle sicher, dass sie in `dist/` gebündelt werden.
- Vermeide das Verfolgen generierter Dateien in git; committe nur Quelle und Konfiguration.

### Code-Stil

- Folge dem vorhandenen TypeScript / ESM-Stil im Root und in `extension/`.
- Halte exportierte API-Namen stabil, wenn sie von Tests oder Service Worker-Importen verwendet werden.
- Importiere Seiteneffekt-Module explizit, wenn es das Vite-Graph erfordert.

## Hinweise für Maintainer

- `dist/` ist absichtlich ignoriert und sollte nicht committet werden.
- Die Erweiterung verwendet ein Root-Repository, nicht ein verschachteltes git-Repository innerhalb von `extension/`.
- Wenn du die Erweiterung lokal in Chrome testen musst, verwende `pnpm build` und lade `dist/` als entpackte Erweiterung.
- Das Manifest ist für Manifest V3 konfiguriert und verwendet `service_worker`.

## Verbesserungsmöglichkeiten

- Füge `pnpm test` oder `pnpm lint` Skripte hinzu, um häufige Workflows zu vereinfachen.
- Füge eine dedizierte README oder Dokumentation für den Build- und Ladeprozess der Erweiterung hinzu.
- Füge echte End-to-End-Tests für die Chrome-Erweiterung mit Playwright oder Puppeteer hinzu.
- Füge Coverage-Berichte für Vitest hinzu und halte Coverage-Baselines ein.
- Verbessere die Popup-UX für Zugänglichkeitsprüfungsergebnisse und Snippet-Kopierfeedback.

---

Wenn du möchtest, kann ich auch helfen, eine kleinere `CONTRIBUTING.md` oder eine Issue/PR-Vorlage für dieses Repository zu schreiben.
