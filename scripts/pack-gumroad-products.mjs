import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { createZipBuffer } from "./zip-utils.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const outDir = path.join(rootDir, "gumroad-assets");

fs.mkdirSync(outDir, { recursive: true });

// 1. Package Gumroad Product #2: WordPress Quote Calculator Plugin & Embed Kit
const wpDistDir = path.join(rootDir, "apps", "wp-calculator-kit", "dist");
const wpQuickstart = `QuoteCraft Interactive Quote Calculator Kit (v1.0.0)
====================================================

What's inside:
1. wp-quote-calculator.zip
   - 1-click installable WordPress plugin.
   - Go to WordPress Admin -> Plugins -> Add New -> Upload Plugin -> upload wp-quote-calculator.zip -> Activate.
   - Configure branding, accent color, logo URL, WhatsApp/lead webhook under Settings -> Quote Calculator.
   - Embed anywhere using shortcodes:
       [quote_calculator preset="solar"]
       [quote_calculator preset="saas-roi"]
       [quote_calculator preset="contractor"]

2. standalone-embed/quote-widget.js & standalone-embed/demo-gallery.html
   - Drop-in Shadow DOM bundle for Shopify, Webflow, Wix, Next.js, or plain HTML (zero CSS conflicts).
   - Open demo-gallery.html in any browser to preview all 3 presets + instant branded A4 PDF export.

Live Interactive Demo: https://nabeel2222.github.io/revenue-suite/
Need custom Excel-to-Web formulas or custom CRM integration?
Order custom setup on Fiverr: https://www.fiverr.com/nabeel_ahmad22
`;

const wpZipBuf = createZipBuffer([
  { name: "QUICKSTART_GUIDE.txt", data: Buffer.from(wpQuickstart, "utf8") },
  { name: "wp-quote-calculator.zip", data: fs.readFileSync(path.join(wpDistDir, "wp-quote-calculator.zip")) },
  { name: "standalone-embed/quote-widget.js", data: fs.readFileSync(path.join(wpDistDir, "quote-widget.js")) },
  { name: "standalone-embed/demo-gallery.html", data: fs.readFileSync(path.join(wpDistDir, "demo-gallery.html")) }
]);
fs.writeFileSync(path.join(outDir, "wp-quote-calculator-pro-kit-v1.0.0.zip"), wpZipBuf);

// 2. Package Gumroad Product #3: n8n + WhatsApp Cloud API Automation Pack
const n8nDir = path.join(rootDir, "apps", "n8n-whatsapp-templates");
const wfDir = path.join(n8nDir, "workflows");
const wfFiles = fs.readdirSync(wfDir).filter((f) => f.endsWith(".json"));
const n8nEntries = [
  { name: "README.md", data: fs.readFileSync(path.join(n8nDir, "README.md")) },
  { name: "docker-compose.yml", data: fs.readFileSync(path.join(n8nDir, "docker-compose.yml")) },
  { name: ".env.example", data: fs.readFileSync(path.join(n8nDir, ".env.example")) },
  ...wfFiles.map((f) => ({ name: `workflows/${f}`, data: fs.readFileSync(path.join(wfDir, f)) }))
];
const n8nZipBuf = createZipBuffer(n8nEntries);
fs.writeFileSync(path.join(outDir, "n8n-whatsapp-ai-pack-v1.0.0.zip"), n8nZipBuf);

// 3. Generate Gumroad 600x600 Square Thumbnails + 1280x720 Covers
const wpThumbSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
  <defs>
    <linearGradient id="wt" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0F172A"/>
      <stop offset="55%" stop-color="#1E1B4B"/>
      <stop offset="100%" stop-color="#0F766E"/>
    </linearGradient>
  </defs>
  <rect width="600" height="600" fill="url(#wt)"/>
  <rect x="44" y="44" width="265" height="38" rx="19" fill="#10B981" fill-opacity="0.22" stroke="#34D399"/>
  <text x="176" y="69" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="800" fill="#6EE7B7">WP PLUGIN + EMBED KIT</text>
  <text x="44" y="150" font-family="Segoe UI, Arial, sans-serif" font-size="46" font-weight="900" fill="#ffffff">QUOTE &amp; ROI</text>
  <text x="44" y="202" font-family="Segoe UI, Arial, sans-serif" font-size="46" font-weight="900" fill="#5EEAD4">CALCULATOR</text>
  <text x="44" y="246" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#C7D2FE">+ Instant Branded PDF Export</text>
  <rect x="44" y="286" width="512" height="190" rx="18" fill="#ffffff"/>
  <rect x="44" y="286" width="512" height="58" rx="18" fill="#0F766E"/>
  <text x="72" y="323" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="800" fill="#ffffff">3 Presets: Solar • SaaS ROI • Contractor</text>
  <text x="72" y="382" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="700" fill="#0F172A">✓ 1-Click WordPress .zip Plugin</text>
  <text x="72" y="418" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="700" fill="#0F172A">✓ Zero-Conflict Shadow DOM Embed</text>
  <text x="72" y="454" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="700" fill="#059669">✓ Zero Monthly SaaS Fees</text>
  <rect x="44" y="502" width="512" height="56" rx="14" fill="#10B981"/>
  <text x="300" y="538" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="900" fill="#052E16">COMMERCIAL USE • ONE-TIME LICENSE</text>
</svg>`;

const n8nThumbSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
  <defs>
    <linearGradient id="nt" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0B1120"/>
      <stop offset="55%" stop-color="#1E1B4B"/>
      <stop offset="100%" stop-color="#065F46"/>
    </linearGradient>
  </defs>
  <rect width="600" height="600" fill="url(#nt)"/>
  <rect x="44" y="44" width="295" height="38" rx="19" fill="#4F46E5" fill-opacity="0.35" stroke="#818CF8"/>
  <text x="191" y="69" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="800" fill="#E0E7FF">N8N JSON + DOCKER STACK</text>
  <text x="44" y="150" font-family="Segoe UI, Arial, sans-serif" font-size="44" font-weight="900" fill="#ffffff">N8N WHATSAPP</text>
  <text x="44" y="202" font-family="Segoe UI, Arial, sans-serif" font-size="44" font-weight="900" fill="#34D399">AI BOT PACK</text>
  <text x="44" y="246" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#C7D2FE">COD Verifier + 24/7 AI Lead Qualifier</text>
  <rect x="44" y="286" width="512" height="190" rx="18" fill="#111827" stroke="#334155" stroke-width="2"/>
  <text x="72" y="332" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="800" fill="#34D399">1. Shopify / Woo COD Verifier JSON</text>
  <text x="72" y="376" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="800" fill="#A5B4FC">2. Multilingual AI Lead Agent JSON</text>
  <text x="72" y="420" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="800" fill="#7DD3FC">3. Self-Hosted Docker Compose Stack</text>
  <text x="72" y="458" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="600" fill="#94A3B8">Official Meta Cloud API • Zero Zapier Fees</text>
  <rect x="44" y="502" width="512" height="56" rx="14" fill="#34D399"/>
  <text x="300" y="538" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="900" fill="#052E16">IMPORT IN 2 MINUTES • FULL SOURCE</text>
</svg>`;

await sharp(Buffer.from(wpThumbSvg)).resize(600, 600).png().toFile(path.join(outDir, "wp-calc-thumb-600x600.png"));
await sharp(Buffer.from(n8nThumbSvg)).resize(600, 600).png().toFile(path.join(outDir, "n8n-pack-thumb-600x600.png"));

// Resize existing crisp 1280x769 Fiverr covers into 1280x720 Gumroad covers!
await sharp(path.join(rootDir, "fiverr-assets", "gig-01-calculator-cover.png")).resize(1280, 720, { fit: "cover" }).png().toFile(path.join(outDir, "wp-calc-cover-1280x720.png"));
await sharp(path.join(rootDir, "fiverr-assets", "gig-02-n8n-whatsapp-cover.png")).resize(1280, 720, { fit: "cover" }).png().toFile(path.join(outDir, "n8n-pack-cover-1280x720.png"));

console.log("Packaged Gumroad Products #2 and #3 cleanly in", outDir);
