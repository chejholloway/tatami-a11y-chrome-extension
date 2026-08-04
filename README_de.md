<p align="center">
  <img src="extension/public/logo.png" alt="tatami-a11y Logo" width="120" />
</p>

## Lies dieses README in deiner Sprache

| Sprache                                       | README                             |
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

### 🙏🏽 Übersetzungsnachweis

Ein besonderer Dank an [Mark Mind](https://www.markmind.dev/) für das Möglichmachen dieser Übersetzungen.

# tatami-a11y Chrome-Erweiterung

Eine Chrome-Erweiterung, die Zugänglichkeitsaudits für `tatami-a11y`-Komponenten bereitstellt. Sie scannt den aktiven Tab nach tatami-a11y-Komponenten, führt automatisierte Axe-Zugänglichkeitsprüfungen durch und zeigt die Ergebnisse mit verwertbaren Korrektur-Snippets an.

Die Erweiterung bietet zwei Oberflächen: ein **DevTools-Panel** (primär, für aktive Entwicklungs-Workflows) und ein **Popup** (sekundär, für schnelle Einzel-Scans). Den vollständigen Leitfaden finden Sie in [USAGE.md](USAGE.md).

## Was sie tut

Wenn Sie das DevTools-Panel öffnen oder auf einer Seite, die tatami-a11y-Komponenten verwendet, auf das Erweiterungs-Symbol klicken, führt die Erweiterung folgende Aktionen aus:

- Entdeckt tatami-a11y-Komponenten an ihrem `data-tatami-component`-Attribut
- Führt Axe-Zugänglichkeitsprüfungen gegen jede Komponente mit WCAG 2.1 AA/AAA- und Best-Practice-Regeln durch
- Auditiert die eigene Oberfläche der Erweiterung gegen WCAG 2.2 AA (siehe [WCAG-2.2-AA-AUDIT-REPORT.md](WCAG-2.2-AA-AUDIT-REPORT.md))
- Zeigt Verstöße mit Auswirkungsstufen (kritisch, ernst, moderat, gering) und WCAG-Leitfaden an
- Generiert kopierbare Code-Snippets zur Behebung häufiger Zugänglichkeitsprobleme
- Erfasst tatami-spezifische Konsolenwarnungen in einem dedizierten Panel
- Bietet Schnelllinks zur Dokumentation, Storybook und Demo-Sites

## Aktueller Status

**[USAGE.md](USAGE.md)** — Entwicklerleitfaden für die Erweiterung

**Vollständig implementierte Funktionen:**

- DevTools-Audit-Panel mit JetBrains Mono Nerd Font UI-Chrome
- Popup-Schnellzugriffs-Oberfläche für schnelle Single-Page-Scans
- Seitenscanner mit Axe-Core-Integration (WCAG 2.1 AA/AAA + Best Practices)
- Audit-Panel-UI mit escapeHtml-Sanitierung, Fokus-Management und Unterstützung für reduzierte Bewegung
- Snippet-Generator mit Korrekturvorlagen für 10+ häufige Verletzungstypen
- Konsolenwarnungs-Interzeptor für tatami-spezifische Warnungen (gepuffert auf 100 Elemente)
- Schnelllinks-Dashboard mit Links zu Dokumentation, Storybook, Demos, GitHub und npm
- WCAG 2.2-AA-Audit der eigenen Oberfläche der Erweiterung (Popup + Audit-Panel) — als sauber verifiziert

**Testabdeckung:**

- 145 Unit-/Integrationstests (alle bestanden)
- 14 E2E-Tests mit Playwright (alle bestanden)
- TypeScript-Kompilierung: sauber (keine Fehler)
- Build-System: Vite + TypeScript, Ausgabe nach `dist/`
- CI: alle Jobs grün auf `main` (Lint, Typecheck, Unit-Tests, E2E, Abhängigkeitsprüfung, Manifest-Validierung)

**Berechtigungsmodell:**

- Verwendet nur `activeTab` + `scripting`-Berechtigungen
- On-Demand-Injektion über Popup-/Panel-Auslöser (keine immer-aktiven Content-Scripts)
- Keine Host-Berechtigungen (Benutzer muss Popup oder Panel explizit öffnen, um einen Scan durchzuführen)

**Bekannte Einschränkungen:**

- Nicht getestet auf Nicht-Chrome-Chromium-Browsern (Edge, Brave, etc.)
- Warnungslimit fest auf 50 im Popup, 100 im Interzeptor codiert
- Kein Coverage-Schwellenwert in CI erzwungen

## Datenschutzerklärung

Diese Erweiterung verarbeitet alle Daten lokal in Ihrem Browser. Es werden keine Daten an externe Server übertragen. Siehe [PRIVACY.md](PRIVACY.md) für Details.

## Installation

Dieses Repository verwendet `pnpm`.

```bash
pnpm install
```

Wenn Sie pnpm noch nicht installiert haben, installieren Sie es zuerst global:

```bash
npm install -g pnpm
```

## Build

Der Build-Prozess kompiliert TypeScript und bündelt die Erweiterungs-Einstiegspunkte.

```bash
pnpm build
```

Dies gibt die Erweiterungsdateien in `dist/` aus. Die erstellte `popup.html` wird in `dist/extension/popup.html` ausgegeben, um mit der Manifest-Konfiguration übereinzustimmen.

## Vorschau

Da dies eine Chrome-Erweiterung ist, wird die Vorschau im Browser durch Laden der entpackten Erweiterung aus `dist/` gehandhabt.

1. Führen Sie den Build aus:
   ```bash
   pnpm build
   ```
2. Öffnen Sie Chrome und gehen Sie zu `chrome://extensions`.
3. Aktivieren Sie den Entwicklermodus.
4. Klicken Sie auf `Load unpacked` und wählen Sie den Ordner `dist/`.

## Tests

Führen Sie die Unit- und Integrationstest-Suite aus:

```bash
pnpm test
```

Führen Sie E2E-Tests mit Playwright aus:

```bash
pnpm e2e
```

Typprüfung ohne Build:

```bash
pnpm typecheck
```

Lint des Codebases:

```bash
pnpm lint
```

## Wichtige Projektdateien

- `package.json` — npm-Skripte und Abhängigkeitsdeklarationen
- `tsconfig.json` — TypeScript-Kompilierungseinstellungen
- `vite.config.ts` — Bundling- und Ausgabekonfiguration
- `extension/manifest.json` — Chrome-Erweiterungs-Manifest (Manifest V3)
- `extension/background.ts` — Service-Worker-Nachrichtenhandler und Injektionslogik
- `extension/popup.ts` — Popup-UI und Laufzeitverhalten
- `extension/panel.ts` — DevTools-Audit-Panel-UI und Laufzeitverhalten
- `extension/devtools.html` — DevTools-Panel-Registrierungsseite
- `extension/scanner.ts` — Seitenscanner und Axe-Integration
- `extension/audit-panel.ts` — Audit-Panel-UI-Logik
- `extension/snippet-generator.ts` — Korrektur-Snippet-Generierung
- `extension/warning-interceptor.ts` — Konsolenwarnungserfassung
- `extension/quick-links.ts` — Schnelllinks-Funktionalität und -Stile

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
│   │   ├── fonts/ (JetBrainsMono Nerd Font)
│   │   └── icons/ (16, 32, 48, 128 px)
│   ├── test/
│   │   ├── setup.ts
│   │   ├── *.test.ts (Unit-/Integrationstests)
│   │   └── e2e/ (Playwright-Tests)
│   └── dist/ (Build-Ausgabe, von git ignoriert)
├── README.md (und 8 Übersetzungen)
├── USAGE.md (und 8 Übersetzungen)
├── PRIVACY.md
├── CONTRIBUTING.md
└── WCAG-2.2-AA-AUDIT-REPORT.md
```

## Mitwirken

Siehe [CONTRIBUTING.md](CONTRIBUTING.md) für das Entwicklungssetup, Code-Richtlinien und Testanweisungen.

## Sicherheitsüberlegungen

- Alle von der Benutzerseite abgeleiteten Zeichenfolgen (Selektoren, Attributwerte, Textinhalte) werden vor dem Rendern in popup.ts, audit-panel.ts und quick-links.ts über `escapeHtml` bereinigt
- Axe-Core-Ausfälle werden abgefangen und geben leere Arrays zurück, anstatt zu werfen
- Das Berechtigungsmodell ist minimal: nur `activeTab` + `scripting`
- Es werden keine Daten an externe Server gesendet; alle Verarbeitungen sind lokal
- Für die Erweiterungsseiten ist in `manifest.json` eine Content Security Policy definiert

## Hinweise für Maintainer

- `dist/` wird absichtlich von git ignoriert und sollte niemals committet werden.
- Die Erweiterung verwendet Manifest V3 mit einem Service-Worker-Hintergrundskript.
- E2E-Tests laufen headless mit Playwrights Chromium und sind in CI stabil.
- Die Erweiterung wird speziell gegen Chrome getestet; andere Chromium-Browser sind nicht getestet.

## Bekannte Probleme

- Fest codierte Limits (50 Warnungen im Popup, 100 im Interzeptor) sollten konfigurierbar sein
- Kein Coverage-Schwellenwert in CI erzwungen
- Kein Versionierungs-/Changelog-Prozess definiert
- Deinstallierungs-/Update-Handling nicht berücksichtigt
- Cross-Browser-Kompatibilität (Edge, Brave, etc.) nicht getestet

## Produktionsbereitschafts-Checkliste

**Blocker (muss vor der Store-Einreichung behoben werden):**

- Auf Nicht-Chrome-Chromium-Browsern testen (Edge, Brave, etc.)
- Versionierungs-/Changelog-Prozess definieren
- Deinstallierungs-/Update-Handling hinzufügen

**Nice-to-haves (verbessern Qualität, blockieren aber nicht):**

- Warnungslimits konfigurierbar machen
- Coverage-Schwellenwert-Erzwingung in CI hinzufügen
- Popup-UX für den Zugänglichkeits-Audit-Ergebnisse verbessern
- Umfassendere E2E-Abdeckung hinzufügen

---

Diese Erweiterung wird aktiv gewartet. Beiträge sind willkommen, insbesondere für die oben aufgeführten Produktionsbereitschafts-Blocker.
