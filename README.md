# QuoteCraft Revenue Suite (Standalone Repo)

An isolated, zero-hosting 3-track revenue suite built around one shared branded PDF & math engine (`packages/quote-core`):

1. **`apps/quickquote-extension`** — **QuoteCraft – PDF Quote & Invoice for WhatsApp** (Manifest V3 Chrome Side-Panel Extension, zero `host_permissions`, offline Pro license gate, CWS ZIP packager, and `CHROMEWEBSTORE.md`).
2. **`apps/wp-calculator-kit`** — **Drop-In Shadow DOM Calculator & WordPress `.zip` Plugin Kit** (Solar Quote, SaaS ROI, and Contractor Estimate presets + 1-click WP plugin with `[quote_calculator]` shortcode & Admin settings + local Loom demo gallery).
3. **`apps/n8n-whatsapp-templates`** — **Production n8n + WhatsApp AI Workflows** (Docker Compose local stack + D2C COD Order Verifier JSON + 24/7 AI Lead Qualifier JSON).
4. **`SALES_AND_LAUNCH_PLAYBOOK.md`** — Exact PKR 5,000 (~$18 USD) 30-day execution, Chrome Web Store launch, Fiverr gigs, Upwork sniper Loom script, and local/UAE outreach playbook.

## Quick Commands

```bash
npm test              # Run all unit, PDF binary, preset, and n8n schema tests
npm run typecheck     # Strict TypeScript check across all packages & apps
npm run build:all     # Build Chrome Extension + CWS .zip + WP Plugin .zip + Demo Gallery
```

## Pushing to Your Own New GitHub Repository

This folder is already initialized as its own independent Git repository (completely isolated from `kitvela`):

```bash
git add .
git commit -m "Initial QuoteCraft 3-track revenue suite"
git branch -M main
git remote add origin https://github.com/<your-username>/<new-repo-name>.git
git push -u origin main
```
