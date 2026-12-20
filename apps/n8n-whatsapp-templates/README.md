# Production n8n + WhatsApp Business AI Workflows

Ready-to-import n8n workflow templates designed for **D2C E-Commerce (COD order confirmation)** and **Service / Solar / Real Estate 24/7 AI Lead Qualification**.

## 20-Minute Local Demo Setup (Zero Hosting Cost)

1. Copy `.env.example` to `.env` and add your free Meta WhatsApp Cloud API test token + free Gemini API key (Google AI Studio).
2. Start local n8n:
   ```bash
   docker compose up -d
   ```
3. Open `http://localhost:5678`, click **Workflows → Import from File**, and import:
   - `workflows/01-whatsapp-cod-order-verifier.json`
   - `workflows/02-ai-lead-qualifier-quote-bot.json`
4. Connect your Google Sheets OAuth credential inside the Google Sheets node.
5. Record a 45-second Loom demo triggering the webhook with Postman/curl and showing the live WhatsApp message + Google Sheet row appear instantly.

## Client Deployment Options (Client Pays Their Own Infra)
- **Self-Hosted Docker VPS:** Hetzner / DigitalOcean / Contabo (\$4–\$6/mo paid by client) with Caddy/Nginx HTTPS.
- **n8n Cloud:** Client's own n8n Cloud account (0 server maintenance for you).
