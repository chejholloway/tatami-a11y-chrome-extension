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

Eine Chrome-Erweiterung, die Zugänglichkeitsaudits für `tatami-a11y`-Komponenten bereitstellt. Sie scannt den aktiven Tab nach tatami-a11y-Komponenten, führt automatisierte Axe-Zugänglichkeitsprüfungen durch und zeigt die Ergebnisse mit korrigierbaren Code-Snippets in einer Popup-Oberfläche an.

## Was sie tut

Diese Erweiterung wrapped die `tatami-a11y`-Komponentenbibliothek als Browser-Erweiterung. Wenn Sie auf das Erweiterungs-Symbol auf einer Seite klicken, die tatami-a11y-Komponenten verwendet, führt sie folgende Aktionen aus:

- Entdeckt tatami-a11y-Komponenten an ihrem `data-tatami-component`-Attribut
- Führt Axe-Zugänglichkeitsprüfungen gegen jede Komponente mit WCAG 2.1 AA/AAA- und Best-Practice-Regeln durch
- Zeigt Verstöße mit Auswirkungsstufen (kritisch, ernst, moderat, gering) und WCAG-Leitfaden an
- Generiert kopierbare Code-Snippets zur Behebung häufiger Zugänglichkeitsprobleme
- Erfasst tatami-spezifische Konsolenwarnungen in einem dedizierten Panel
- Bietet Schnelllinks zur Dokumentation, Storybook und Demo-Sites

**[USAGE_de.md](USAGE_de.md)** — Entwicklerleitfaden für die Erweiterung

## Aktueller Status

**Vollständig implementierte Funktionen:**

- Seitenscanner mit Axe-Core-Integration (WCAG 2.1 AA/AAA + Best Practices)
- Audit-Panel-UI mit escapeHtml-Sanitierung, Fokus-Management und Unterstützung für reduzierte Bewegung
- Snippet-Generator mit Korrekturvorlagen für 10+ häufige Verstöße
- Konsolenwarnungs-Interzeptor für tatami-spezifische Warnungen (gepuffert auf 100 Elemente)
- Schnelllinks-Dashboard mit Links zur Dokumentation, Storybook, Demos, GitHub und npm

**Testabdeckung:**

- 145 Unit/Integrationstests (143 bestanden, 2 fehlgeschlagen im Popup-Warnungs-Handling)
- 14 E2E-Tests mit Playwright (12 bestanden, 2 instabil aufgrund der Erweiterungs-ID-Erkennung)
- TypeScript-Kompilierung: sauber (keine Fehler)
- Build-System: Vite + TypeScript, Ausgabe nach `dist/`

**Berechtigungsmodell:**

- Verwendet nur `activeTab` + `scripting`-Berechtigungen
- On-Demand-Injektion über Popup-Auslösung (keine immer-aktiven Content-Scripts)
- Keine Host-Berechtigungen (Benutzer muss Popup explizit öffnen zum Scannen)

**Bekannte Einschränkungen:**

- E2E-Tests haben intermittierende Ausfälle bei der Erweiterungs-ID-Erkennung
- Keine Content Security Policy im Manifest definiert
- Kein Datenschutzrichtlinien-Dokument (erforderlich für Chrome Web Store)
- Nicht getestet auf Nicht-Chrome Chromium-Browsern (Edge, Brave, etc.)
- Warnungslimit fest auf 50 im Popup, 100 im Interzeptor codiert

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
│   │   ├── *.test.ts (Unit/Integrationstests)
│   │   └── e2e/ (Playwright-Tests)
│   └── public/
│       └── icons/ (16, 32, 48, 128 px)
├── README.md (und 8 Übersetzungen)
└── dist/ (Build-Ausgabe, von git ignoriert)
```

## Mitwirken

### Fehler beheben

1. Installieren Sie Abhängigkeiten mit `pnpm install`.
2. Nehmen Sie Ihre Code-Änderung in `extension/` oder Root-Konfiguration vor.
3. Führen Sie Tests aus: `pnpm test` und `pnpm typecheck`.
4. Build zum Verifizieren: `pnpm build`.
5. Laden Sie die entpackte Erweiterung aus `dist/` für manuelle Tests.

### Funktionen hinzufügen

- Halten Sie den Berechtigungsumfang minimal (bevorzugen Sie `activeTab` über breitere Berechtigungen).
- Verwenden Sie On-Demand-Script-Injektion statt immer-aktiver Content-Scripts.
- Wenn Sie web-zugängliche Ressourcen hinzufügen, aktualisieren Sie `extension/manifest.json`.
- Fügen Sie Tests für neue Funktionalität hinzu (Unit/Integration und E2E falls zutreffend).
- Stellen Sie sicher, dass alle vom Benutzer abgeleiteten Inhalte vor dem Rendern mit `escapeHtml` bereinigt werden.

### Codestil

- Befolgen Sie den vorhandenen TypeScript / ESM-Stil.
- Halten Sie exportierte API-Namen stabil, wenn sie von Tests oder dem Service-Worker verwendet werden.
- Verwenden Sie `escapeHtml` für alle von der Benutzerseite abgeleiteten Inhalte, die in die Erweiterungs-UI gerendert werden.

## Sicherheitsüberlegungen

- Alle von der Benutzerseite abgeleiteten Zeichenfolgen (Selektoren, Attributwerte, Textinhalte) werden vor dem Rendern in popup.ts, audit-panel.ts und quick-links.ts über `escapeHtml` bereinigt
- Axe-Core-Ausfälle werden abgefangen und geben leere Arrays zurück, anstatt zu werfen
- Das Berechtigungsmodell ist minimal: nur `activeTab` + `scripting`
- Es werden keine Daten an externe Server gesendet; alle Verarbeitungen sind lokal
- **Fehlend:** Eine Content Security Policy sollte manifest.json vor der Store-Einreichung hinzugefügt werden

## Hinweise für Maintainer

- `dist/` wird absichtlich von git ignoriert und sollte niemals committet werden.
- Die Erweiterung verwendet Manifest V3 mit einem Service-Worker-Hintergrundskript.
- E2E-Tests verwenden Playwrights Chromium; sie können aufgrund des Timings der Erweiterungs-ID-Erkennung instabil sein.
- Die Erweiterung wird speziell gegen Chrome getestet; andere Chromium-Browser sind nicht getestet.

## Bekannte Probleme

- 2 Unit-Tests in popup.test.ts schlagen aufgrund von Warnungs-Handling-Edge-Fällen fehl (erwartete Array-Längen-Diskrepanzen)
- 2 E2E-Tests schlagen intermittierend aufgrund von Erweiterungs-ID-Erkennungsproblemen in Playwright fehl
- Kein Datenschutzrichtlinien-Dokument (erforderlich für Chrome Web Store-Einreichung)
- Keine Content Security Policy in manifest.json definiert
- Fest codierte Limits (50 Warnungen im Popup, 100 im Interzeptor) sollten konfigurierbar sein
- Kein CONTRIBUTING.md oder Issue/PR-Vorlagen
- Kein Coverage-Schwellenwert in CI erzwungen
- Kein Versionierungs/Changelog-Prozess definiert
- Deinstallierungs/Update-Handling nicht berücksichtigt
- Cross-Browser-Kompatibilität (Edge, Brave, etc.) nicht getestet

## Produktionsbereitschafts-Checkliste

**Blocker (muss vor Store-Einreichung behoben werden):**

- Datenschutzrichtlinien-Dokument hinzufügen
- Content Security Policy zu manifest.json hinzufügen
- 2 fehlgeschlagene Unit-Tests in popup.test.ts beheben (Warnungs-Handling)
- E2E-Test-Instabilität beheben (Erweiterungs-ID-Erkennung)
- CONTRIBUTING.md oder Mitwirkungs-Abschnitt hinzufügen
- Issue/PR-Vorlagen hinzufügen

**Nice-to-haves (verbessern Qualität, blockieren aber nicht):**

- Warnungslimits konfigurierbar machen
- Coverage-Schwellenwert in CI erzwingen
- Versionierungs/Changelog-Prozess definieren
- Auf Edge/Brave/andere Chromium-Browser testen
- Deinstallierungs/Update-Handling berücksichtigen
- Lint-Skript zu package.json hinzufügen (existiert bereits, aber nicht dokumentiert)
- Popup-UX für Zugänglichkeits-Audit-Ergebnisse verbessern
- Umfassendere E2E-Abdeckung hinzufügen

---

⚠️ **Übersetzungshinweis:** Diese Übersetzung wurde strukturell aktualisiert, um mit der neuen englischen Version übereinzustimmen, aber die technische Genauigkeit der neuen Abschnitte wurde nicht von Muttersprachlern überprüft. Eine Überprüfung wird empfohlen, bevor Sie sich vollständig auf diese Übersetzung für technische Entscheidungen verlassen.

Diese Erweiterung wird aktiv gewartet. Beiträge sind willkommen, insbesondere für die oben aufgeführten Produktionsbereitschafts-Blocker.
