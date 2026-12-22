# Chrome Web Store Listing — QuoteCraft – PDF Quote & Invoice for WhatsApp

> Last Updated: 2026-12-22

## Store Listing

**Extension Name** [REQUIRED]
QuoteCraft – PDF Quote & Invoice for WhatsApp

**Short Description** [REQUIRED]
Create branded PDF quotes and invoices in 5 seconds alongside WhatsApp Web, Gmail, or any tab. Copy-paste chat summary offline.

**Detailed Description** [REQUIRED]
Create professional, branded PDF quotations, estimates, and invoices right beside WhatsApp Web, Gmail, LinkedIn, or any browser tab without switching apps.

FEATURES
• Instant Side Panel — Open QuoteCraft next to your active chat so you never lose track of a customer conversation
• 1-Click Saved Product Catalog — Save your frequently sold products, packages, and services once and add them to any quote in one click
• Branded Print-Ready PDFs — Customize your business name, tagline, brand accent color, currency (USD, PKR, AED, GBP, EUR, SAR), payment details, and company logo
• Automatic Math — Instantly calculates line subtotals, percentage discounts, tax/GST, and grand totals
• Copy Formatted Chat Summary — Copy a clean bold-formatted quote breakdown ready to paste directly into WhatsApp Web, email, or any messenger
• Direct WhatsApp Send — Open a pre-filled WhatsApp chat message with your customer's phone number and quote details
• 100% Offline & Private — Every quote and PDF is created directly on your device with zero uploads and zero account sign-up required

HOW TO USE
1. Click the QuoteCraft icon in your Chrome toolbar to open the side panel beside WhatsApp Web or any tab
2. Open the Brand & Pro tab once to enter your company name, currency, brand color, and payment note
3. Save your common items in the Catalog tab for one-click quoting
4. In the Quote tab, tap your items, adjust quantities, and click Download Branded PDF or Copy Chat Summary

PRIVACY
QuoteCraft does not collect, read, or transmit any personal data, chat messages, or website content. Your business profile, saved product catalog, and quote counts stay strictly on your own device and are never sent to any external server.

PERMISSIONS
• Side Panel — Opens the QuoteCraft quote builder cleanly next to your current tab
• Storage — Saves your company profile, product catalog, and preferences locally on your device so you do not have to re-enter them

DISCLAIMER
QuoteCraft is an independent productivity tool and is not affiliated with, endorsed by, or sponsored by WhatsApp LLC or Meta Platforms, Inc.

SUPPORT
Questions, feature requests, or custom business catalog setups: hello@kitvela.com

Version 1.0.0 — Initial public release with branded PDF quotes/invoices, saved catalog, multi-currency totals, and WhatsApp chat summary export.

**Category** [REQUIRED]
Productivity

**Single Purpose** [REQUIRED]
Creates branded PDF quotes and invoices from a browser side panel and formats a plain-text summary ready to paste into WhatsApp Web or email.

**Primary Language** [REQUIRED]
English

## Graphics & Assets

| Asset | Dimensions | Status | Filename |
|-------|-----------|--------|----------|
| Store Icon [REQUIRED] | 128×128 PNG | ✅ Ready | `dist/icons/icon-128.png` |
| Screenshot 1 [REQUIRED] | 1280×800 | ✅ Ready | `store-assets/01-whatsapp-quote-builder.png` |
| Screenshot 2 [RECOMMENDED] | 1280×800 | ✅ Ready | `store-assets/02-catalog-and-branding.png` |
| Screenshot 3 [RECOMMENDED] | 1280×800 | ✅ Ready | `store-assets/03-branded-pdf-showcase.png` |
| Small Promo Tile [RECOMMENDED] | 440×280 | ✅ Ready | `store-assets/promo-small-440x280.png` |

## Permissions Justification

| Permission | Type | Justification |
|------------|------|---------------|
| `sidePanel` | permissions | Displays the QuoteCraft quote and invoice builder beside the user's active browser tab (such as WhatsApp Web or Gmail) when the user clicks the toolbar icon. |
| `storage` | permissions | Stores the user's business profile, saved product catalog, and daily quote count locally on the user's device so settings persist across browser sessions. |
| `https://api.gumroad.com/*` | host_permissions | Verifies optional Pro license keys with Gumroad's public license verification endpoint ONLY when a user manually enters a license key and clicks Activate Pro. Never accesses browsing data or other websites. |

## Privacy & Data Use

### Data Collection

**Does the extension collect user data?** No

All user settings (business name, contact details, optional logo image, saved catalog items, and license status) are stored exclusively on the local device and are never transmitted to any developer or third-party server.

### Data Use Certification
- [x] Data is NOT sold to third parties
- [x] Data is NOT used for purposes unrelated to the extension's core functionality
- [x] Data is NOT used for creditworthiness or lending purposes

## Privacy Policy

**Privacy Policy URL** [REQUIRED]
`https://nabeel2222.github.io/revenue-suite/privacy.html`

*(Hosted from `docs/privacy.html` via GitHub Pages once you enable Pages on `main` → `/docs`.)*

> **QuoteCraft PDF Privacy Policy (Effective 2026-12-21)**
> QuoteCraft ("the Extension") respects your privacy. The Extension operates 100% locally inside your browser.
> 1. **Data Collected:** We do not collect, track, sell, or transmit any personal information, browsing history, WhatsApp messages, or customer quote data to any server.
> 2. **Local Storage:** Your company branding, saved product catalog, logo image, and Pro license status are saved strictly on your local device so they persist between sessions. You can clear all stored data at any time by removing the Extension.
> 3. **Third-Party Sharing:** We do not use third-party analytics, trackers, or advertising scripts inside the Extension.
> 4. **Contact:** For privacy questions, contact hello@kitvela.com.

## Distribution

**Visibility**: Public
**Regions**: All regions

## Developer Info

**Publisher Name** [REQUIRED]: Nabeel Ahmed / QuoteCraft Studio
**Contact Email** [REQUIRED]: *(Enter your public support email in the Chrome Developer Dashboard)*
**Support URL / Email** [RECOMMENDED]: `https://github.com/nabeel2222/revenue-suite/issues`
**Homepage URL** [RECOMMENDED]: `https://nabeel2222.github.io/revenue-suite/`

## Version History

| Version | Date | Changes | Status |
|---------|------|---------|--------|
| 1.0.0 | 2026-12-21 | Initial release: Side-panel quote & invoice builder, saved catalog, 6 currencies, branded PDF generator, WhatsApp text copy, offline Pro license gate. | Draft |
