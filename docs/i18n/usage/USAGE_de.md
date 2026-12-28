# tatami-a11y Chrome-Erweiterung — Bedienungsanleitung

Diese Anleitung erklärt, wie Sie die tatami-a11y Chrome-Erweiterung verwenden, um die Barrierefreiheit von tatami-a11y-Komponenten in Ihren Webanwendungen zu prüfen.

## Installieren der Erweiterung für die lokale Nutzung

Die Erweiterung kann als entpackte Erweiterung in Chrome für die lokale Entwicklung und das Testen geladen werden. Siehe den [Vorschau-Abschnitt von README.md](../../../README.md#preview) für detaillierte Installationsschritte.

Kurze Zusammenfassung:

1. Erweiterung erstellen: `pnpm build`
2. Öffnen Sie Chrome und navigieren Sie zu `chrome://extensions`
3. Aktivieren Sie den Entwicklermodus
4. Klicken Sie auf "Entpackt laden" und wählen Sie den Ordner `dist/extension/`

## Wahl zwischen Popup und DevTools-Panel

Die Erweiterung bietet zwei Einstiegspunkte für die Barrierefreiheitsprüfung:

### Popup

- **Wann verwenden:** Schnelle Scans auf einer einzelnen Seite, wenn DevTools nicht geöffnet ist
- **Zugriff:** Klicken Sie auf das Erweiterungssymbol in der Chrome-Symbolleiste
- **Am besten für:** Gelegentliche Überprüfungen, schnelle Audits, Benutzer, die eine einfachere Oberfläche bevorzugen

### DevTools-Panel

- **Wann verwenden:** Während der aktiven Entwicklung, wenn DevTools bereits geöffnet ist
- **Zugriff:** Öffnen Sie Chrome DevTools (F12 oder Cmd+Option+I), suchen Sie dann nach dem "tatami-a11y Audit"-Panel in der DevTools-Seitenleiste
- **Am besten für:** Entwicklungs-Workflow, wiederholte Scans während der Komponenten-Iteration, wenn Sie bereits debuggen

Beide Oberflächen greifen auf dieselbe zugrundeliegende Scan-Logik zu und teilen die Komponentenerkennung, sodass die Ergebnisse unabhängig davon, welche Sie verwenden, konsistent sind.

## Auslösen eines Scans und Lesen der Ergebnisse

### Auslösen eines Scans

**Vom Popup:**

1. Navigieren Sie zu einer Seite mit tatami-a11y-Komponenten
2. Klicken Sie auf das Erweiterungssymbol, um das Popup zu öffnen
3. Der Scan wird automatisch ausgeführt, wenn das Popup geöffnet wird

**Vom DevTools-Panel:**

1. Öffnen Sie Chrome DevTools auf einer Seite mit tatami-a11y-Komponenten
2. Wählen Sie das "tatami-a11y Audit"-Panel aus der Seitenleiste
3. Klicken Sie auf die Schaltfläche "Scan Page"

### Verstehen der Scan-Ergebnisse

Die Ergebnisse sind nach Komponenten organisiert und zeigen jede tatami-a11y-Komponente auf der Seite mit ihren Barrierefreiheitsverletzungen an.

**Auswirkungsstufen:**

- **Kritisch (Critical):** Dringende Probleme, die den Zugang für Benutzer mit Behinderungen blockieren
- **Ernst (Serious):** Erhebliche Barrierefreiheitshindernisse
- **Mäßig (Moderate):** Weniger schwerwiegend, aber immer noch problematisch
- **Gering (Minor):** Kosmetische oder geringfügige Barrierefreiheitsprobleme

**Komponentenanzeige:**
Jede Komponente zeigt:

- Komponentenname (z. B. "accordion", "button", "dialog")
- Anzahl der Verletzungen (farbcodiert nach Schweregrad)
- Verletzungsdetails mit Beschreibungen

**Verletzungsdetails:**
Jede Verletzung umfasst:

- Auswirkungs-Badge (critical/serious/moderate/minor)
- Beschreibung des Barrierefreiheitsproblems
- Hilfetext, der das Problem erklärt
- WCAG-Referenzlink (zur offiziellen WCAG-Dokumentation)
- Aktionsschaltflächen: "Copy Fix" und "Inspect"

## Verwenden der generierten Fix-Snippets

Die Erweiterung generiert Code-Snippets für die Behebung häufiger Barrierefreiheitsprobleme.

**So verwenden Sie ein Fix-Snippet:**

1. Finden Sie eine Verletzung in den Scan-Ergebnissen
2. Klicken Sie auf die Schaltfläche "Copy Fix"
3. Der Schaltflächentext ändert sich temporär in "Copied!"
4. Fügen Sie das Snippet in Ihren Code ein
5. Passen Sie das Snippet an Ihre spezifische Komponentenimplementierung an

**Beispiel:**
Für eine Farbkontrast-Verletzung bietet das Snippet:

```javascript
// Fix for: color-contrast (critical)
// Ensure foreground/background contrast >= 4.5:1 (AA) or 7:1 (AAA)
// Adjust colors to meet requirements

// Example - darken text on light background:
element.style.color = "#1a1a1a"; // Dark text
element.style.backgroundColor = "#fff"; // White background
```

Das Snippet enthält die spezifische WCAG-Anforderung und Beispielkorrekturen, die Sie an Ihren Code anpassen können.

## Konsolenwarnungs-Panel

Die Erweiterung enthält einen Konsolenwarnungs-Interceptor, der tatami-a11y-spezifische Warnungen erfasst.

**Was er erfasst:**

- Warnungen speziell von tatami-a11y-Komponenten
- Entwicklerwarnungen über Barrierefreiheitsprobleme
- Komponenteninitialisierungsprobleme

**Warum es sich von Axe-Scan-Ergebnissen unterscheidet:**

- Axe-Scan-Ergebnisse erkennen strukturelle Barrierefreiheitsprobleme (fehlende Labels, Tastaturfallen usw.)
- Konsolenwarnungen erfassen tatami-spezifische Entwicklernachrichten und Komponentenprobleme
- Verwenden Sie beide zusammen für umfassendes Debugging

**Lesen von Konsolenwarnungen:**

- Warnungen erscheinen im Abschnitt "Console Warnings" des Popup/Panel
- Jede Warnung zeigt die Nachricht, Quelle und den Zeitstempel an
- Hilft bei der Identifizierung von Komponentenebene-Problemen, die Axe möglicherweise übersieht

## Quick-Links-Dashboard

Die Erweiterung bietet schnellen Zugriff auf tatami-a11y-Ressourcen in der Fußzeile sowohl des Popup als auch des Panel.

**Verfügbare Links:**

- **Storybook:** Interaktive Komponentenbeispiele und Dokumentation
- **Docs:** Vollständige API-Dokumentation und Bedienungsanleitungen
- **Demo:** Live-Demo-Site, das tatami-a11y-Komponenten zeigt
- **Astro Demo:** Beispiel-Integration mit dem Astro-Framework
- **Privacy:** Datenschutzrichtlinie für die Erweiterung

Diese Links helfen Ihnen, beim Debuggen von Barrierefreiheitsproblemen schnell auf Dokumentation zu verweisen.

## End-to-End-Beispiel

Lassen Sie uns ein realistisches Szenario durchgehen: Behebung eines Barrierefreiheitsproblems in einer Dialog-Komponente.

**Szenario:** Sie haben eine Dialog-Komponente, die aufgrund schlechtem Farbkontrast die Barrierefreiheitsprüfungen nicht besteht.

**Schritt 1: Erweiterung erstellen und laden**

```bash
pnpm build
# Load dist/extension/ as unpacked extension in Chrome
```

**Schritt 2: Öffnen Sie Ihre Anwendung**
Navigieren Sie in Chrome zur Seite mit Ihrer Dialog-Komponente.

**Schritt 3: Führen Sie den Scan aus**

- Klicken Sie auf das Erweiterungssymbol, um das Popup zu öffnen
- Der Scan wird automatisch ausgeführt

**Schritt 4: Lesen Sie die Ergebnisse**
Sie sehen:

- Komponente: "dialog" mit 1 Verletzung
- Auswirkung: "critical"
- Beschreibung: "Elements must have sufficient color contrast"
- Hilfetext erklärt die 4.5:1-Kontrastverhältnisanforderung

**Schritt 5: Holen Sie sich die Korrektur**

- Klicken Sie auf "Copy Fix" bei der Verletzung
- Das Snippet zeigt:

```javascript
// Fix for: color-contrast (critical)
// Ensure foreground/background contrast >= 4.5:1 (AA) or 7:1 (AAA)
element.style.color = "#1a1a1a";
element.style.backgroundColor = "#fff";
```

**Schritt 6: Wenden Sie die Korrektur an**

- Aktualisieren Sie das CSS Ihrer Dialog-Komponente, um die vorgeschlagenen Farben zu verwenden
- Stellen Sie sicher, dass Ihr Text und Hintergrund die Kontrastanforderung erfüllen

**Schritt 7: Überprüfen Sie die Korrektur**

- Laden Sie Ihre Anwendung neu
- Öffnen Sie das Erweiterungs-Popup erneut
- Die Dialog-Komponente zeigt jetzt "0 violations"

**Schritt 8: Überprüfen Sie Konsolenwarnungen**

- Überprüfen Sie den Abschnitt "Console Warnings" auf tatami-spezifische Probleme
- Keine Warnungen im Zusammenhang mit Ihrer Dialog-Komponente

**Ergebnis:** Ihre Dialog-Komponente besteht jetzt die Barrierefreiheitsprüfungen mit ordnungsgemäßem Farbkontrast.

## Tipps für effektive Nutzung

1. **Häufig scannen:** Führen Sie Scans während der Entwicklung durch, nicht nur vor der Bereitstellung
2. **Mit kritisch/ernst beginnen:** Priorisieren Sie die Behebung von Verletzungen mit hoher Auswirkung zuerst
3. **Beide Oberflächen verwenden:** Verwenden Sie das DevTools-Panel während der Entwicklung, das Popup für schnelle Überprüfungen
4. **Konsolenwarnungen überprüfen:** Überprüfen Sie sowohl Axe-Ergebnisse als auch Konsolenwarnungen für vollständige Abdeckung
5. **WCAG-Dokumentation referenzieren:** Verwenden Sie die bereitgestellten WCAG-Links, um die Anforderungen tiefgehend zu verstehen
6. **Mit Bildschirmlesegeräten testen:** Die Erweiterung erfasst Codeprobleme, testen Sie jedoch mit tatsächlicher Hilfstechnologie

## Fehlerbehebung

**Erweiterung wird nicht geladen:**

- Stellen Sie sicher, dass Sie kürzlich `pnpm build` ausgeführt haben
- Überprüfen Sie, dass Sie den Ordner `dist/extension/` ausgewählt haben, nicht `dist/`
- Versuchen Sie, die Erweiterung von chrome://extensions neu zu laden

**Scan findet keine Komponenten:**

- Überprüfen Sie, ob Ihre Komponenten das Attribut `data-tatami-component` haben
- Überprüfen Sie, ob die Seite tatsächlich tatami-a11y-Komponenten verwendet
- Stellen Sie sicher, dass Sie auf dem richtigen Tab sind (die Erweiterung scannt den aktiven Tab)

**Fix-Snippets funktionieren nicht:**

- Passen Sie das Snippet an Ihre spezifische Komponentenstruktur an
- Überprüfen Sie, ob das Snippet das richtige Element anvisiert
- Überprüfen Sie die CSS-Spezifität, wenn Stile nicht angewendet werden

**Konsolenwarnungen erscheinen nicht:**

- Stellen Sie sicher, dass tatami-a11y-Komponenten tatsächlich Warnungen protokollieren
- Überprüfen Sie, ob der Warnungs-Interceptor aktiv ist (automatisch beim Laden der Erweiterung)
- Aktualisieren Sie die Seite nach dem Laden der Erweiterung

## Zusätzliche Ressourcen

- [Chrome-Erweiterungsdokumentation](https://developer.chrome.com/docs/extensions/)
- [WCAG 2.1-Richtlinien](https://www.w3.org/WAI/WCAG21/quickref/)
- [Axe-Dokumentation](https://www.deque.com/axe/)
- [tatami-a11y-Dokumentation](https://tatami-a11y-docs.surge.sh)
