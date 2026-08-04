<p align="center">
  <img src="../../extension/public/logo.png" alt="tatami-a11y Logo" width="120" />
</p>

## Lies dieses README in deiner Sprache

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

### 🙏🏽 Übersetzungsnachweis

Ein besonderer Dank an [Mark Mind](https://www.markmind.dev/) für das Möglichmachen dieser Übersetzungen.

# tatami-a11y Chrome-Erweiterung

Eine Chrome-Erweiterung, die [tatami-a11y](https://github.com/chejholloway/tatami-a11y)-Komponenten auf Barrierefreiheitsprobleme prüft. Sie scannt den aktiven Tab nach `tatami-a11y`-Komponenten, führt automatisierte Axe-Prüfungen durch und zeigt die Ergebnisse mit verwertbaren Korrektur-Snippets an – über ein DevTools-Panel oder ein Popup, je nachdem, was besser zu Ihrer Arbeitsweise passt.

## ⚠️ Vor der Installation: Dies benötigt eine noch nicht veröffentlichte `tatami-a11y`-Version

Der Scanner findet Komponenten, indem er auf der Seite nach einem
`data-tatami-component`-Attribut sucht. **Dieses Attribut existiert im
aktuell veröffentlichten `tatami-a11y` (1.2.0) nicht.** Bis eine
Core-Library-Version es hinzufügt, wird diese Erweiterung auf einer echten
Seite, die das veröffentlichte Paket verwendet, keine Komponenten finden –
alles andere (das Panel, das Popup, die Audit-Oberfläche, der
Snippet-Generator) funktioniert, aber der eigentliche Erkennungsschritt
hat noch nichts zu erkennen.

Das ist das eine echte Hindernis zwischen „gebaut und getestet" und
„nützlich auf einer echten Website". Es wird als separate, ausdrücklich
geprüfte Änderung an der Core-Library bearbeitet – siehe
`DATA_ATTR_PROPOSAL.md`, sobald es existiert, oder das Tracking-Issue des Projekts.

## Was sie tut

Wenn Sie das DevTools-Panel öffnen oder auf einer Seite, die
`tatami-a11y`-Komponenten verwendet, auf das Erweiterungs-Symbol klicken,
führt die Erweiterung folgende Aktionen aus:

- Entdeckt `tatami-a11y`-Komponenten über `data-tatami-component` (in Erwartung der obigen Core-Version)
- Führt Axe-Prüfungen gegen jede Komponente mit WCAG 2.1 AA/AAA- und Best-Practice-Regeln durch
- Zeigt Verstöße mit Auswirkungsstufen und WCAG-Leitfaden an
- Generiert kopierbare Korrektur-Snippets für häufige Verstöße
- Erfasst `tatami-a11y`-spezifische Konsolenwarnungen in einem dedizierten Panel
- Bietet Schnelllinks zu Dokumentation, Storybook und Demo-Sites

Den vollständigen Leitfaden finden Sie in [USAGE.md](../../../USAGE.md).

## Aktueller Status

**Oberflächen:** ein DevTools-Panel (primär) und ein Popup (sekundär, für schnelle Einzel-Scans). Beide teilen dieselbe Scan-/Audit-Logik.

**Implementiert und getestet:**

- Seitenscanner mit Axe-Core-Integration
- Audit-Panel mit bereinigter Darstellung, Fokus-Management und Unterstützung für reduzierte Bewegung
- Snippet-Generator für 10+ häufige Verletzungstypen
- Konsolenwarnungs-Interzeptor (gepuffert auf 100 Einträge)
- Schnelllinks-Dashboard
- Die eigene Oberfläche der Erweiterung wurde gegen WCAG 2.2 AA auditiert – siehe `WCAG-2.2-AA-AUDIT-REPORT.md`
- 145 Unit-/Integrationstests, 14 E2E-Tests, alle bestanden; CI grün auf `main`

**Berechtigungsmodell:** nur `activeTab` + `scripting`. On-Demand-Injektion über den Popup- oder Panel-Auslöser – keine immer-aktiven Content-Scripts, keine Host-Berechtigungen.

**Bekannte Einschränkungen, offen gesagt:**

- Erfordert ein unveröffentlichtes `tatami-a11y`-Core-Update (`data-tatami-component`), um Komponenten tatsächlich zu erkennen – siehe Warnung oben
- Speziell gegen Chrome getestet; andere Chromium-Browser (Edge, Brave) wurden nicht ausprobiert
- Die Warnungspuffer-Limits (50 im Popup, 100 im Interzeptor) sind fest codiert, nicht konfigurierbar
- In CI wird kein Coverage-Schwellenwert erzwungen

## Datenschutz

Die gesamte Verarbeitung erfolgt lokal in Ihrem Browser. Es wird nichts irgendwohin übertragen. Siehe [PRIVACY.md](../../../PRIVACY.md).

## Installation

```bash
pnpm install
```

Wenn Sie pnpm nicht haben: `npm install -g pnpm`

## Build

```bash
pnpm build
```

Ausgabe nach `dist/`.

## Vorschau

1. `pnpm build`
2. Chrome → `chrome://extensions`
3. Entwicklermodus aktivieren
4. Load unpacked → `dist/` auswählen

## Tests

```bash
pnpm test        # Unit-/Integration
pnpm e2e          # Playwright E2E
pnpm typecheck
pnpm lint
```

## Wichtige Projektdateien

- `extension/manifest.json` — MV3-Manifest
- `extension/background.ts` — Service Worker, Nachrichtenverarbeitung, Injektion
- `extension/popup.ts` / `extension/panel.ts` — die beiden Oberflächen
- `extension/scanner.ts` — Scanner + Axe-Integration
- `extension/audit-panel.ts` — Audit-UI-Logik
- `extension/snippet-generator.ts`, `extension/warning-interceptor.ts`, `extension/quick-links.ts`
- `CHANGELOG.md` — Versionshistorie (Keep a Changelog, Semantische Versionierung)

## Mitwirken

Siehe [CONTRIBUTING.md](../../../CONTRIBUTING.md).

## Sicherheit

- Alle von der Benutzerseite abgeleiteten Inhalte werden vor dem Rendern über `escapeHtml` bereinigt
- Axe-Core-Fehler werden abgefangen, nicht geworfen
- Minimales Berechtigungsmodell; keine externe Datenübertragung
- CSP für Erweiterungsseiten in `manifest.json` definiert

---

Diese Erweiterung wird aktiv gewartet. Beiträge sind willkommen.
