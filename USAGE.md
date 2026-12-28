# tatami-a11y Chrome Extension — Usage Guide

This guide explains how to use the tatami-a11y Chrome Extension to audit accessibility of tatami-a11y components in your web applications.

## Installing the Extension for Local Use

The extension can be loaded as an unpacked extension in Chrome for local development and testing. See the [Preview section of README.md](README.md#preview) for detailed installation steps.

Quick summary:

1. Build the extension: `pnpm build`
2. Open Chrome and navigate to `chrome://extensions`
3. Enable Developer mode
4. Click "Load unpacked" and select the `dist/extension/` folder

## Choosing Between Popup and DevTools Panel

The extension provides two entry points for accessibility auditing:

### Popup

- **When to use:** Quick scans on a single page, when you don't have DevTools open
- **How to access:** Click the extension icon in Chrome's toolbar
- **Best for:** Casual checks, quick audits, users who prefer simpler interface

### DevTools Panel

- **When to use:** During active development when you already have DevTools open
- **How to access:** Open Chrome DevTools (F12 or Cmd+Option+I), then look for the "tatami-a11y Audit" panel in the DevTools sidebar
- **Best for:** Development workflow, repeated scans during component iteration, when you're already debugging

Both interfaces access the same underlying scan logic and share component detection, so results are consistent regardless of which you use.

## Triggering a Scan and Reading Results

### Triggering a Scan

**From Popup:**

1. Navigate to a page with tatami-a11y components
2. Click the extension icon to open the popup
3. The scan runs automatically when the popup opens

**From DevTools Panel:**

1. Open Chrome DevTools on a page with tatami-a11y components
2. Select the "tatami-a11y Audit" panel from the sidebar
3. Click the "Scan Page" button

### Understanding Scan Results

Results are organized by component, showing each tatami-a11y component found on the page with its accessibility violations.

**Impact Levels:**

- **Critical:** Urgent issues that block access for users with disabilities
- **Serious:** Significant accessibility barriers
- **Moderate:** Less severe but still problematic
- **Minor:** Cosmetic or minor accessibility issues

**Component Display:**
Each component shows:

- Component name (e.g., "accordion", "button", "dialog")
- Number of violations (color-coded by severity)
- Violation details with descriptions

**Violation Details:**
Each violation includes:

- Impact badge (critical/serious/moderate/minor)
- Description of the accessibility issue
- Help text explaining the problem
- WCAG reference link (to official WCAG documentation)
- Action buttons: "Copy Fix" and "Inspect"

## Using Generated Fix Snippets

The extension generates code snippets for fixing common accessibility issues.

**To use a fix snippet:**

1. Find a violation in the scan results
2. Click the "Copy Fix" button
3. The button text changes to "Copied!" temporarily
4. Paste the snippet into your code
5. Adapt the snippet to your specific component implementation

**Example:**
For a color-contrast violation, the snippet provides:

```javascript
// Fix for: color-contrast (critical)
// Ensure foreground/background contrast >= 4.5:1 (AA) or 7:1 (AAA)
// Adjust colors to meet requirements

// Example - darken text on light background:
element.style.color = "#1a1a1a"; // Dark text
element.style.backgroundColor = "#fff"; // White background
```

The snippet includes the specific WCAG requirement and example fixes you can adapt to your code.

## Console Warning Panel

The extension includes a console warning interceptor that captures tatami-a11y specific warnings.

**What it catches:**

- Warnings specifically from tatami-a11y components
- Developer warnings about accessibility issues
- Component initialization problems

**Why it's different from Axe scan results:**

- Axe scan results detect structural accessibility issues (missing labels, keyboard traps, etc.)
- Console warnings capture tatami-specific developer messages and component issues
- Use both together for comprehensive debugging

**Reading console warnings:**

- Warnings appear in the "Console Warnings" section of the popup/panel
- Each warning shows the message, source, and timestamp
- Helps identify component-level issues that Axe might miss

## Quick-Links Dashboard

The extension provides quick access to tatami-a11y resources in the footer of both popup and panel.

**Available links:**

- **Storybook:** Interactive component examples and documentation
- **Docs:** Full API documentation and usage guides
- **Demo:** Live demo site showcasing tatami-a11y components
- **Astro Demo:** Example integration with Astro framework
- **Privacy:** Privacy policy for the extension

These links help you quickly reference documentation while debugging accessibility issues.

## End-to-End Example

Let's walk through a realistic scenario: fixing an accessibility issue in a dialog component.

**Scenario:** You have a dialog component that fails accessibility checks due to poor color contrast.

**Step 1: Build and load the extension**

```bash
pnpm build
# Load dist/extension/ as unpacked extension in Chrome
```

**Step 2: Open your application**
Navigate to the page with your dialog component in Chrome.

**Step 3: Run the scan**

- Click the extension icon to open the popup
- The scan runs automatically

**Step 4: Read the results**
You see:

- Component: "dialog" with 1 violation
- Impact: "critical"
- Description: "Elements must have sufficient color contrast"
- Help text explains the 4.5:1 contrast ratio requirement

**Step 5: Get the fix**

- Click "Copy Fix" on the violation
- The snippet shows:

```javascript
// Fix for: color-contrast (critical)
// Ensure foreground/background contrast >= 4.5:1 (AA) or 7:1 (AAA)
element.style.color = "#1a1a1a";
element.style.backgroundColor = "#fff";
```

**Step 6: Apply the fix**

- Update your dialog component's CSS to use the suggested colors
- Ensure your text and background meet the contrast requirement

**Step 7: Verify the fix**

- Reload your application
- Open the extension popup again
- The dialog component now shows "0 violations"

**Step 8: Check console warnings**

- Review the "Console Warnings" section for any tatami-specific issues
- No warnings related to your dialog component

**Result:** Your dialog component now passes accessibility checks with proper color contrast.

## Tips for Effective Use

1. **Scan frequently:** Run scans during development, not just before deployment
2. **Start with critical/serious:** Prioritize fixing high-impact violations first
3. **Use both interfaces:** Use DevTools panel during development, popup for quick checks
4. **Check console warnings:** Review both Axe results and console warnings for complete coverage
5. **Reference WCAG docs:** Use the provided WCAG links to understand requirements deeply
6. **Test with screen readers:** The extension catches code issues, but test with actual assistive technology

## Troubleshooting

**Extension not loading:**

- Ensure you've run `pnpm build` recently
- Check that you selected the `dist/extension/` folder, not `dist/`
- Try reloading the extension from chrome://extensions

**Scan finds no components:**

- Verify your components have the `data-tatami-component` attribute
- Check that the page actually uses tatami-a11y components
- Ensure you're on the correct tab (extension scans the active tab)

**Fix snippets don't work:**

- Adapt the snippet to your specific component structure
- Check that the snippet targets the correct element
- Verify CSS specificity if styles aren't applying

**Console warnings not appearing:**

- Ensure tatami-a11y components are actually logging warnings
- Check that the warning interceptor is active (automatic with extension load)
- Refresh the page after loading the extension

## Additional Resources

- [Chrome Extension Documentation](https://developer.chrome.com/docs/extensions/)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Axe Documentation](https://www.deque.com/axe/)
- [tatami-a11y Documentation](https://tatami-a11y-docs.surge.sh)
