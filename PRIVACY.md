# Privacy Policy

Last updated: December 28, 2026

## Overview

The Tatami-A11y DevTools Extension is a Chrome extension that provides accessibility auditing for `tatami-a11y` components. This privacy policy explains how the extension handles your data.

## Data Collection

The extension requests the following permissions:

- **activeTab**: Allows the extension to access the content of the current tab when you click the extension icon
- **scripting**: Allows the extension to inject scripts into the current tab to perform accessibility scans

## What Data We Access

When you click the extension icon on a webpage, or press "Scan Page" in the DevTools panel:

1. The extension scans the current tab's DOM for elements with the `data-tatami-component` attribute
2. It runs the Axe-core accessibility library against those elements to detect WCAG violations
3. From then until you reload or leave the page, it captures console warnings that mention tatami or related accessibility terms, such as "aria-"

## Data Processing and Storage

**All processing is local to your browser.** The extension:

- Processes all data within your browser using JavaScript
- Does not transmit any data to external servers
- Does not store any data persistently
- Discards scan results shown in the popup or panel when you close it
- Keeps captured warnings (up to 100) in the memory of the page itself until you reload or leave it

## Data Sharing

**We do not share your data with any third parties.** Since all processing is local and no data is transmitted or stored, there is no data to share.

## Third-Party Services

The extension uses the following open-source libraries:

- **Axe-core** (by Deque Systems): An accessibility testing engine that runs entirely in your browser
- **tatami-a11y**: The component library being audited

Both libraries run locally in your browser. Neither library transmits data to external servers in the context of this extension.

## Data Retention

The extension does not retain any data. Scan results and console warnings are held only in memory. They are gone once you close the popup or panel and reload or leave the page.

## Your Rights

Since the extension does not collect, transmit, or store any data, there is no personal data to access, modify, or delete. You can remove the extension at any time through Chrome's extension management interface.

## Children's Privacy

The extension is not directed to children under 13 and does not knowingly collect any personal information from children.

## Changes to This Policy

We may update this privacy policy from time to time. We will notify users of any material changes by updating the "Last updated" date at the top of this policy.

## Contact

If you have questions about this privacy policy, please contact us through the extension's GitHub repository: https://github.com/chejholloway/tatami-a11y-chrome-extension

## Compliance Statement

This extension's use of information received from Google APIs adheres to the Chrome Web Store User Data Policy, including the Limited Use requirements. All data processing is performed locally in the user's browser for the sole purpose of providing accessibility auditing functionality. No data is transmitted to or stored by any external service.
