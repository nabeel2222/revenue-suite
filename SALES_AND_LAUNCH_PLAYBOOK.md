# 30-Day Sales & Launch Playbook (PKR 5,000 / ~USD $18 Budget)

---

## 1. Exact Budget Allocation (Total: PKR 5,000 / ~$18 USD)

| Spend | Cost | Where It Goes |
| :--- | :--- | :--- |
| **Chrome Web Store Developer Fee** | **PKR ~1,400 ($5 one-time)** | Publish **QuoteCraft – PDF Quote & Invoice for WhatsApp** (allows up to 20 extensions permanently). |
| **Upwork Connects (~65 Connects)** | **PKR ~2,700 ($10)** | **4 to 6 sniper proposals ONLY** (strict rules below — never boost!). |
| **Gemini / LLM API Test Credit** | **PKR 0–900 ($0–$3)** | Free Google AI Studio Gemini tier works for demos; keep PKR 900 reserve for extra test volume. |
| **Fiverr Gigs, Gumroad, Direct PK/UAE WhatsApp** | **PKR 0** | 100% organic/direct — zero domain or hosting costs. |

---

## 2. Track 1 Launch: QuoteCraft Chrome Extension (Days 1–7)

### Publish Steps
1. Run `npm run build:extension && npm run zip:extension` inside `revenue-suite/`.
2. Load `apps/quickquote-extension/dist` unpacked in `chrome://extensions` and capture **3 clean 1280×800 screenshots**:
   - Screenshot 1: QuoteCraft side panel open next to `web.whatsapp.com` building a quote.
   - Screenshot 2: Generated branded A4 PDF opened in Chrome.
   - Screenshot 3: Saved Catalog & Brand Profile tabs.
3. Host the Privacy Policy from `CHROMEWEBSTORE.md` on a free public GitHub Gist or Notion page.
4. Pay the **$5 one-time fee** at the Chrome Web Store Developer Dashboard, upload `apps/quickquote-extension/dist-zip/quotecraft-pdf-cws-v1.0.0.zip`, and paste every field directly from `CHROMEWEBSTORE.md`.
5. **Monetization Setup (Gumroad — $0 upfront):**
   - Create a Gumroad product: **QuoteCraft Pro Lifetime License — $15** (or **$19**).
   - Pre-generate 50 unique keys in 1 second:
     ```bash
     npm run mint:keys -- 50 GUM
     ```
   - Paste those keys into Gumroad's "Offer unique license keys" (or custom list) so buyers receive a working `QCPRO-...` key automatically on checkout!

### Zero-Cost Traffic Posts (Days 5–14)
- **Reddit** (`r/smallbusiness`, `r/freelance`, `r/SideProject`, `r/WhatsApp`): Post a 30-second GIF showing a WhatsApp seller generating a branded PDF quote in 5 seconds without leaving WhatsApp Web.
- **LinkedIn & Local Business Facebook/WhatsApp Groups (PK/UAE):** Offer **free setup** of the free extension + upsell custom company catalog + logo Pro setup for **PKR 15,000–35,000**.

---

## 3. Track 2 & Track 3: Copy-Paste Fiverr Gigs ($0 Cost)

### Fiverr Gig #1 — Interactive Web Calculator + PDF Quote (WordPress / Shopify / Webflow)
- **Title:** `I will build a custom interactive quote calculator with PDF export for WordPress or Shopify`
- **Tags:** `cost calculator`, `wordpress plugin`, `quote calculator`, `pdf generator`, `roi calculator`
- **Pricing Tiers:**
  - **Basic ($149 | 3 days):** Custom interactive calculator (up to 6 inputs) embedded on WordPress/Shopify/Webflow/HTML with your brand colors.
  - **Standard ($349 | 5 days):** Full calculator + **Instant Branded PDF Quote Download** + WhatsApp/Email Lead Capture + 1-click WordPress `.zip` plugin with Admin settings.
  - **Premium ($649 | 7 days):** Multi-step calculator + Excel formula conversion + Branded PDF Proposal + CRM/Google Sheets/Webhook integration + full installation support.
- **Gig Video (45 sec):** Open `apps/wp-calculator-kit/dist/demo-gallery.html` in Chrome and record yourself adjusting sliders on the Solar, SaaS ROI, and Contractor calculators and opening the generated PDF!

### Fiverr Gig #2 — n8n + WhatsApp Business AI Automation
- **Title:** `I will build custom n8n AI workflows and WhatsApp Business automation with Google Sheets`
- **Tags:** `n8n automation`, `whatsapp chatbot`, `ai agent`, `cod verification`, `workflow automation`
- **Pricing Tiers:**
  - **Basic ($95 | 2 days):** Troubleshoot/fix an existing n8n workflow OR deploy self-hosted n8n on your VPS with Docker & HTTPS.
  - **Standard ($295 | 4 days):** Complete WhatsApp COD Order Verification OR 24/7 AI Lead Qualifier workflow connected to Google Sheets / CRM.
  - **Premium ($595 | 7 days):** Full multi-language AI WhatsApp sales agent (English/Arabic/Urdu) + CRM sync + owner alerts + 14-day monitoring.

---

## 4. Upwork Sniper Strategy (Protect Your $10 / 65 Connects!)

### Saved Search Queries (Check 3x Daily)
1. `"cost calculator" OR "quote calculator" OR "ROI calculator" OR "excel to web"`
2. `"n8n" AND ("whatsapp" OR "AI" OR "webhook" OR "sheets")`
3. `"wordpress calculator plugin" OR "PDF quote generator"`

### Non-Negotiable Filter Before Spending Connects
- Payment Method **Verified**
- Client has prior hires OR clear, detailed project description
- Posted **< 3 hours ago** with **< 15 proposals**
- Costs **8–14 Connects** (NEVER boost your proposal!)

### The 15-Minute "Instant Loom" Proposal Template
> Hi [Client Name],
>
> Instead of sending a generic pitch, I spent 15 minutes wiring up a quick working preview of your [Solar / Roofing / SaaS ROI / n8n WhatsApp] flow so you can see how cleanly it runs:
> **[Link to 45-second Loom video]**
>
> You get:
> - Runs 100% on your own site (1-click WordPress `.zip` plugin or 2-line Shopify/Webflow embed — zero monthly tool fees)
> - Instant branded PDF quote download + automatic lead capture to your email/WhatsApp/Google Sheet
> - Clean admin settings so you can adjust prices yourself anytime
>
> If you share your spreadsheet or exact numbers, I can deliver the finished version within 48 hours. Happy to hop on a quick 10-minute chat or start right away.
>
> Best,
> [Your Name]

---

## 5. Direct Local & UAE Outreach Script (PKR 0 Cost — Fastest Cash)

Target **30 local D2C clothing/Shopify brands** (Instagram/Facebook ads running COD in Lahore/Karachi/Islamabad) and **30 Solar/Real Estate businesses** via WhatsApp/LinkedIn:

> Assalam-o-Alaikum [Name], saw your [brand/solar page] running ads—great offer!
>
> Quick question: are you still confirming COD orders / sending customer quotes manually on WhatsApp?
>
> I built a lightweight tool that sends **branded PDF quotes in 5 seconds inside WhatsApp Web** (and an automated **WhatsApp COD order confirmation bot** that cuts fake returns).
>
> Happy to send you a 30-second video demo customized with your company name—mind if I share it here?

**Pricing for Local/GCC Clients:**
- **QuickQuote Pro Custom Catalog Setup:** PKR 15,000–30,000 (one-time)
- **WhatsApp COD Verifier or AI Lead Bot (n8n):** PKR 40,000–90,000 setup (+ optional PKR 10,000/mo support)
- **Branded Website Solar/Property Calculator + PDF Quote:** PKR 50,000–120,000 setup

---

## 6. 30-Day Execution Checklist

- **Days 1–3:** Verify & test all 3 tools locally, record 3 Loom demos, submit **QuoteCraft** to Chrome Web Store ($5), publish Gumroad Pro key product ($0).
- **Days 4–5:** Publish both Fiverr gigs ($0), update Upwork profile headline & portfolio with demo screenshots/videos.
- **Days 6–20:** Send **10 personalized local/UAE outreach messages/day** ($0) + **4–6 sniper Upwork proposals** total ($10 Connects) ONLY on perfect-fit jobs with a custom 45-sec Loom preview.
- **Days 21–30:** Deliver first 1–3 paid clients fast, collect 5-star reviews/testimonials, and reinvest Month 1 profits ($200–$900) into Month 2 growth (Shopify App Store $19 registration + targeted promotion).
