import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const extRoot = path.resolve(__dirname, "..");
const repoRoot = path.resolve(extRoot, "../..");
const docsDir = path.join(repoRoot, "docs");
const assetsDir = path.join(extRoot, "store-assets");

fs.mkdirSync(assetsDir, { recursive: true });

// 1. Render crisp 440x280 Chrome Web Store Small Promo Tile via Sharp
const promoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="280" viewBox="0 0 440 280">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#312E81"/>
      <stop offset="55%" stop-color="#4F46E5"/>
      <stop offset="100%" stop-color="#0F766E"/>
    </linearGradient>
  </defs>
  <rect width="440" height="280" fill="url(#bg)"/>
  <circle cx="395" cy="40" r="88" fill="#ffffff" fill-opacity="0.07"/>
  <circle cx="50" cy="255" r="70" fill="#14B8A6" fill-opacity="0.16"/>

  <!-- Mini badge icon -->
  <rect x="28" y="32" width="54" height="54" rx="14" fill="#ffffff" fill-opacity="0.15" stroke="#ffffff" stroke-opacity="0.28"/>
  <path d="M43 44h16l8 8v24a2.5 2.5 0 0 1-2.5 2.5H43a2.5 2.5 0 0 1-2.5-2.5V46.5A2.5 2.5 0 0 1 43 44z" fill="#ffffff"/>
  <path d="M58 55l-7 10h5l-2 9 9-12h-5l0-7z" fill="#4F46E5"/>

  <text x="96" y="55" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="800" fill="#ffffff">QuoteCraft PDF</text>
  <text x="96" y="77" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="600" fill="#C7D2FE">For WhatsApp Web, Gmail &amp; Any Tab</text>

  <text x="28" y="132" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="800" fill="#ffffff">Branded PDF Quotes</text>
  <text x="28" y="160" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="800" fill="#5EEAD4">in 5 Seconds — Offline.</text>

  <rect x="28" y="186" width="122" height="28" rx="14" fill="#ffffff" fill-opacity="0.16"/>
  <text x="89" y="204" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="700" fill="#ffffff">1-Click Catalog</text>

  <rect x="160" y="186" width="122" height="28" rx="14" fill="#ffffff" fill-opacity="0.16"/>
  <text x="221" y="204" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="700" fill="#ffffff">Auto Tax &amp; Totals</text>

  <rect x="292" y="186" width="120" height="28" rx="14" fill="#ffffff" fill-opacity="0.16"/>
  <text x="352" y="204" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="700" fill="#ffffff">100% Private</text>

  <text x="28" y="252" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="600" fill="#E2E8F0">Zero uploads • Zero account required • Copy-paste chat summary</text>
</svg>`;

await sharp(Buffer.from(promoSvg))
  .resize(440, 280)
  .png()
  .toFile(path.join(assetsDir, "promo-small-440x280.png"));

// 2. Render crisp 1280x800 Branded PDF Showcase graphic (Screenshot #3)
const pdfShowcaseSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="800" viewBox="0 0 1280 800">
  <defs>
    <linearGradient id="canvasBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0F172A"/>
      <stop offset="100%" stop-color="#1E1B4B"/>
    </linearGradient>
    <filter id="shadow" x="-10%" y="-10%" width="130%" height="130%">
      <feDropShadow dx="0" dy="18" stdDeviation="20" flood-color="#000000" flood-opacity="0.35"/>
    </filter>
  </defs>
  <rect width="1280" height="800" fill="url(#canvasBg)"/>

  <!-- Left marketing column -->
  <rect x="64" y="120" width="210" height="34" rx="17" fill="#10B981" fill-opacity="0.2" stroke="#10B981" stroke-opacity="0.5"/>
  <text x="169" y="142" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="700" fill="#6EE7B7">PRINT-READY A4 PDF OUTPUT</text>

  <text x="64" y="218" font-family="Segoe UI, Arial, sans-serif" font-size="44" font-weight="800" fill="#ffffff">Send Client-Ready</text>
  <text x="64" y="272" font-family="Segoe UI, Arial, sans-serif" font-size="44" font-weight="800" fill="#818CF8">Branded PDF Quotes</text>
  <text x="64" y="326" font-family="Segoe UI, Arial, sans-serif" font-size="44" font-weight="800" fill="#ffffff">Straight in Chat.</text>

  <text x="64" y="392" font-family="Segoe UI, Arial, sans-serif" font-size="19" fill="#CBD5E1">• Your company logo, brand color &amp; currency</text>
  <text x="64" y="432" font-family="Segoe UI, Arial, sans-serif" font-size="19" fill="#CBD5E1">• Itemized line totals, discounts &amp; GST/tax</text>
  <text x="64" y="472" font-family="Segoe UI, Arial, sans-serif" font-size="19" fill="#CBD5E1">• Payment terms &amp; validity printed cleanly</text>
  <text x="64" y="512" font-family="Segoe UI, Arial, sans-serif" font-size="19" fill="#CBD5E1">• 100% offline — generated locally in Chrome</text>

  <rect x="64" y="580" width="445" height="72" rx="14" fill="#ffffff" fill-opacity="0.08" stroke="#ffffff" stroke-opacity="0.16"/>
  <text x="86" y="610" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="700" fill="#5EEAD4">SUPPORTED CURRENCIES</text>
  <text x="86" y="636" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="600" fill="#ffffff">USD ($)  •  PKR (Rs)  •  AED  •  GBP (£)  •  EUR (€)  •  SAR</text>

  <!-- Right A4 PDF Sheet Mockup -->
  <g filter="url(#shadow)">
    <rect x="650" y="64" width="540" height="672" rx="10" fill="#ffffff"/>
    <!-- PDF Brand Header -->
    <rect x="650" y="64" width="540" height="96" rx="10" fill="#0F766E"/>
    <rect x="650" y="130" width="540" height="30" fill="#0F766E"/>
    <text x="684" y="106" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="800" fill="#ffffff">SunPeak Solar EPC</text>
    <text x="684" y="128" font-family="Segoe UI, Arial, sans-serif" font-size="12" fill="#CCFBF1">Certified Tier-1 Turnkey Solar Solutions</text>
    <text x="684" y="146" font-family="Segoe UI, Arial, sans-serif" font-size="11" fill="#99F6E4">+92 300 1234567  |  sales@sunpeak.example</text>

    <text x="1156" y="104" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="800" fill="#ffffff">QUOTATION</text>
    <text x="1156" y="126" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" fill="#CCFBF1">Ref: QC-261222-4812</text>
    <text x="1156" y="144" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="11" fill="#99F6E4">Date: 2026-12-22</text>

    <!-- Prepared For Box -->
    <rect x="684" y="182" width="472" height="68" rx="6" fill="#F8FAFC" stroke="#E2E8F0"/>
    <text x="700" y="202" font-family="Segoe UI, Arial, sans-serif" font-size="10" font-weight="700" fill="#0F766E">PREPARED FOR</text>
    <text x="700" y="222" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0F172A">Ali Raza</text>
    <text x="700" y="240" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" fill="#64748B">+92 300 1234567  |  DHA Lahore</text>
    <text x="1140" y="222" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#475569">Valid for 7 days</text>

    <!-- Table Header -->
    <rect x="684" y="274" width="472" height="32" fill="#0F766E"/>
    <text x="698" y="294" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="700" fill="#ffffff">ITEM / DESCRIPTION</text>
    <text x="975" y="294" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="700" fill="#ffffff">QTY</text>
    <text x="1062" y="294" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="700" fill="#ffffff">PRICE</text>
    <text x="1144" y="294" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="700" fill="#ffffff">TOTAL</text>

    <!-- Row 1 -->
    <text x="698" y="330" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="700" fill="#0F172A">10kW Hybrid Solar Package</text>
    <text x="698" y="346" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" fill="#64748B">18x 585W N-Type Bifacial Panels + Hybrid Inverter</text>
    <text x="975" y="334" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="12.5" fill="#0F172A">1</text>
    <text x="1062" y="334" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="12.5" fill="#0F172A">$4,800</text>
    <text x="1144" y="334" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="12.5" font-weight="700" fill="#0F172A">$4,800.00</text>
    <line x1="684" y1="360" x2="1156" y2="360" stroke="#E2E8F0"/>

    <!-- Row 2 -->
    <rect x="684" y="361" width="472" height="52" fill="#F8FAFC"/>
    <text x="698" y="384" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="700" fill="#0F172A">Net Metering &amp; Installation</text>
    <text x="698" y="400" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" fill="#64748B">Complete cabling, earthing &amp; green meter filing</text>
    <text x="975" y="388" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="12.5" fill="#0F172A">1</text>
    <text x="1062" y="388" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="12.5" fill="#0F172A">$450</text>
    <text x="1144" y="388" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="12.5" font-weight="700" fill="#0F172A">$450.00</text>
    <line x1="684" y1="414" x2="1156" y2="414" stroke="#E2E8F0"/>

    <!-- Totals -->
    <text x="975" y="454" font-family="Segoe UI, Arial, sans-serif" font-size="12.5" fill="#64748B">Subtotal</text>
    <text x="1144" y="454" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="12.5" fill="#0F172A">$5,250.00</text>

    <text x="975" y="478" font-family="Segoe UI, Arial, sans-serif" font-size="12.5" fill="#64748B">Discount (5%)</text>
    <text x="1144" y="478" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="12.5" fill="#059669">-$262.50</text>

    <rect x="960" y="496" width="196" height="42" rx="6" fill="#0F766E"/>
    <text x="976" y="522" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="800" fill="#ffffff">TOTAL</text>
    <text x="1144" y="522" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="800" fill="#ffffff">$4,987.50</text>

    <!-- Notes & Footer -->
    <text x="684" y="586" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="700" fill="#0F766E">NOTES &amp; TERMS</text>
    <text x="684" y="608" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" fill="#64748B">- Payment Details: 50% booking advance, 50% on commissioning</text>
    <text x="684" y="628" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" fill="#64748B">- Includes 25-year linear panel performance warranty</text>

    <line x1="684" y1="686" x2="1156" y2="686" stroke="#E2E8F0"/>
    <text x="684" y="710" font-family="Segoe UI, Arial, sans-serif" font-size="11" fill="#64748B">Thank you for your business - SunPeak Solar EPC</text>
  </g>
</svg>`;

await sharp(Buffer.from(pdfShowcaseSvg))
  .resize(1280, 800)
  .png()
  .toFile(path.join(assetsDir, "03-branded-pdf-showcase.png"));

// 3. Capture real 1280x800 live browser screenshots of Track 1 (Quote tab + Brand & Pro tab) using Playwright
const playwrightPath = require.resolve("playwright", {
  paths: [path.resolve(repoRoot, "../toolhub/node_modules"), repoRoot],
});
const { chromium } = require(playwrightPath);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".png": "image/png",
};

const server = http.createServer((req, res) => {
  const rel = ((req.url || "/").split("?")[0] || "/").replace(/^\/+/, "") || "index.html";
  const fp = path.join(docsDir, rel);
  if (!fs.existsSync(fp) || fs.statSync(fp).isDirectory()) {
    res.writeHead(404);
    res.end("Not found");
    return;
  }
  const ext = path.extname(fp).toLowerCase();
  res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
  fs.createReadStream(fp).pipe(res);
});

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const port = server.address().port;

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await page.goto(`http://127.0.0.1:${port}/index.html`, { waitUntil: "networkidle" });

  // Fill realistic sample data inside the QuoteCraft side-panel iframe for Screenshot #1
  const frame = page.frameLocator(".sidepanel-iframe");
  await frame.locator("#customerName").fill("Ali Raza");
  await frame.locator("#customerPhone").fill("+92 300 1234567");
  await frame.locator(".chip-btn").first().click();
  await page.waitForTimeout(250);

  await page.screenshot({
    path: path.join(assetsDir, "01-whatsapp-quote-builder.png"),
    fullPage: false,
  });

  // Switch iframe to Brand & Pro tab (clean branding setup, no real key exposed) for Screenshot #2
  await frame.locator('[data-tab="brand"]').click();
  await frame.locator("#brandName").fill("SunPeak Solar EPC");
  await frame.locator("#brandTagline").fill("Tier-1 Turnkey Solar Installers");
  await frame.locator("#brandColor").fill("#0F766E");
  await frame.locator("#saveBrandBtn").click();
  await frame.locator('[data-tab="catalog"]').click();
  await page.waitForTimeout(250);

  await page.screenshot({
    path: path.join(assetsDir, "02-catalog-and-branding.png"),
    fullPage: false,
  });
} finally {
  await browser.close();
  server.close();
}

// Verify exact pixel sizes required by Chrome Web Store
for (const [file, w, h] of [
  ["01-whatsapp-quote-builder.png", 1280, 800],
  ["02-catalog-and-branding.png", 1280, 800],
  ["03-branded-pdf-showcase.png", 1280, 800],
  ["promo-small-440x280.png", 440, 280],
]) {
  const meta = await sharp(path.join(assetsDir, file)).metadata();
  if (meta.width !== w || meta.height !== h) {
    throw new Error(`${file} has wrong dimensions: ${meta.width}x${meta.height} (expected ${w}x${h})`);
  }
  console.log(`Verified CWS asset: ${file} (${meta.width}x${meta.height})`);
}
