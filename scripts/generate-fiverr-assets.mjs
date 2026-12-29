import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const outDir = path.join(rootDir, "fiverr-assets");

fs.mkdirSync(outDir, { recursive: true });

// Fiverr recommended gig gallery dimensions: 1280x769 (min 712x430)
const gig1Svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="769" viewBox="0 0 1280 769">
  <defs>
    <linearGradient id="bg1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0F172A"/>
      <stop offset="55%" stop-color="#1E1B4B"/>
      <stop offset="100%" stop-color="#0F766E"/>
    </linearGradient>
    <filter id="sh1" x="-10%" y="-10%" width="130%" height="130%">
      <feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#000000" flood-opacity="0.4"/>
    </filter>
  </defs>
  <rect width="1280" height="769" fill="url(#bg1)"/>
  <circle cx="1180" cy="80" r="200" fill="#14B8A6" fill-opacity="0.12"/>
  <circle cx="90" cy="700" r="170" fill="#6366F1" fill-opacity="0.15"/>

  <!-- Top pill -->
  <rect x="64" y="64" width="330" height="40" rx="20" fill="#10B981" fill-opacity="0.2" stroke="#34D399" stroke-opacity="0.6"/>
  <text x="229" y="90" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="800" fill="#6EE7B7">WORDPRESS • SHOPIFY • WEBFLOW</text>

  <!-- Headline -->
  <text x="64" y="182" font-family="Segoe UI, Arial, sans-serif" font-size="56" font-weight="900" fill="#ffffff">CUSTOM QUOTE</text>
  <text x="64" y="246" font-family="Segoe UI, Arial, sans-serif" font-size="56" font-weight="900" fill="#5EEAD4">&amp; ROI CALCULATOR</text>
  <text x="64" y="302" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="700" fill="#C7D2FE">+ Instant Branded PDF Export</text>

  <!-- Feature bullets -->
  <rect x="64" y="346" width="540" height="54" rx="12" fill="#ffffff" fill-opacity="0.09"/>
  <text x="88" y="380" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#ffffff">✓  Excel Formulas → Interactive Web Tool</text>

  <rect x="64" y="414" width="540" height="54" rx="12" fill="#ffffff" fill-opacity="0.09"/>
  <text x="88" y="448" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#ffffff">✓  1-Click Branded PDF Quote + WhatsApp Lead</text>

  <rect x="64" y="482" width="540" height="54" rx="12" fill="#ffffff" fill-opacity="0.09"/>
  <text x="88" y="516" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#ffffff">✓  Zero Monthly Fees (WordPress .zip / Embed)</text>

  <!-- Niches strip -->
  <text x="64" y="596" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="700" fill="#94A3B8">SOLAR  •  CONTRACTORS  •  SAAS ROI  •  REAL ESTATE  •  LOANS</text>
  <rect x="64" y="628" width="290" height="56" rx="14" fill="#10B981"/>
  <text x="209" y="664" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="900" fill="#052E16">48-HOUR DELIVERY →</text>

  <!-- Right UI Mockup Card -->
  <g filter="url(#sh1)">
    <rect x="670" y="72" width="546" height="624" rx="20" fill="#ffffff"/>
    <rect x="670" y="72" width="546" height="104" rx="20" fill="#0F766E"/>
    <rect x="670" y="144" width="546" height="32" fill="#0F766E"/>
    <text x="706" y="114" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#99F6E4">INTERACTIVE LEAD CALCULATOR</text>
    <text x="706" y="150" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="800" fill="#ffffff">Instant Solar &amp; Cost Estimator</text>

    <!-- Sliders mockup -->
    <text x="706" y="216" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="700" fill="#334155">Monthly Usage / Area</text>
    <text x="1180" y="216" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="800" fill="#0F766E">1,250 kWh</text>
    <rect x="706" y="232" width="474" height="12" rx="6" fill="#E2E8F0"/>
    <rect x="706" y="232" width="310" height="12" rx="6" fill="#0F766E"/>
    <circle cx="1016" cy="238" r="14" fill="#ffffff" stroke="#0F766E" stroke-width="5"/>

    <text x="706" y="294" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="700" fill="#334155">Package / Finish Tier</text>
    <rect x="706" y="308" width="474" height="48" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
    <text x="726" y="338" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="600" fill="#0F172A">Tier-1 Premium Package (Recommended)</text>

    <!-- Result Highlight -->
    <rect x="706" y="384" width="474" height="106" rx="14" fill="#0F766E"/>
    <text x="730" y="416" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="600" fill="#CCFBF1">ESTIMATED TURNKEY QUOTE</text>
    <text x="730" y="468" font-family="Segoe UI, Arial, sans-serif" font-size="44" font-weight="900" fill="#ffffff">$15,400.00</text>
    <text x="1156" y="462" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="700" fill="#5EEAD4">Payback: 3.1 Yrs</text>

    <!-- Metric boxes -->
    <rect x="706" y="508" width="228" height="72" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="2"/>
    <text x="724" y="534" font-family="Segoe UI, Arial, sans-serif" font-size="13" fill="#64748B">System Size</text>
    <text x="724" y="564" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="800" fill="#0F172A">10.5 kW</text>

    <rect x="952" y="508" width="228" height="72" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="2"/>
    <text x="970" y="534" font-family="Segoe UI, Arial, sans-serif" font-size="13" fill="#64748B">Annual Savings</text>
    <text x="970" y="564" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="800" fill="#059669">$4,920 / yr</text>

    <!-- CTA button -->
    <rect x="706" y="600" width="474" height="60" rx="12" fill="#4F46E5"/>
    <text x="943" y="638" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="800" fill="#ffffff">Download Branded PDF Proposal ↓</text>
  </g>
</svg>`;

const gig2Svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="769" viewBox="0 0 1280 769">
  <defs>
    <linearGradient id="bg2" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0B1120"/>
      <stop offset="55%" stop-color="#1E1B4B"/>
      <stop offset="100%" stop-color="#065F46"/>
    </linearGradient>
    <filter id="sh2" x="-10%" y="-10%" width="130%" height="130%">
      <feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#000000" flood-opacity="0.38"/>
    </filter>
  </defs>
  <rect width="1280" height="769" fill="url(#bg2)"/>
  <circle cx="1160" cy="110" r="190" fill="#10B981" fill-opacity="0.14"/>
  <circle cx="110" cy="690" r="170" fill="#4F46E5" fill-opacity="0.16"/>

  <!-- Top pill -->
  <rect x="64" y="64" width="385" height="40" rx="20" fill="#4F46E5" fill-opacity="0.35" stroke="#818CF8" stroke-opacity="0.7"/>
  <text x="256" y="90" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="800" fill="#E0E7FF">N8N • WHATSAPP CLOUD API • AI AGENTS</text>

  <text x="64" y="182" font-family="Segoe UI, Arial, sans-serif" font-size="56" font-weight="900" fill="#ffffff">N8N &amp; WHATSAPP</text>
  <text x="64" y="246" font-family="Segoe UI, Arial, sans-serif" font-size="56" font-weight="900" fill="#34D399">AI AUTOMATION</text>
  <text x="64" y="302" font-family="Segoe UI, Arial, sans-serif" font-size="32" font-weight="700" fill="#C7D2FE">24/7 Lead Qualifier &amp; COD Order Bots</text>

  <rect x="64" y="348" width="540" height="54" rx="12" fill="#ffffff" fill-opacity="0.09"/>
  <text x="88" y="382" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#ffffff">✓  Official Meta WhatsApp Cloud API + n8n</text>

  <rect x="64" y="416" width="540" height="54" rx="12" fill="#ffffff" fill-opacity="0.09"/>
  <text x="88" y="450" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#ffffff">✓  Shopify / WooCommerce COD Confirmation</text>

  <rect x="64" y="484" width="540" height="54" rx="12" fill="#ffffff" fill-opacity="0.09"/>
  <text x="88" y="518" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#ffffff">✓  Google Sheets / HubSpot / CRM Auto-Sync</text>

  <text x="64" y="596" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="700" fill="#94A3B8">OPENAI  •  GEMINI  •  CLAUDE  •  DOCKER SELF-HOSTED N8N</text>
  <rect x="64" y="628" width="305" height="56" rx="14" fill="#34D399"/>
  <text x="216" y="664" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="900" fill="#052E16">FAST TURNKEY SETUP →</text>

  <!-- Right Workflow Visual Diagram -->
  <g filter="url(#sh2)">
    <rect x="674" y="84" width="540" height="600" rx="20" fill="#111827" stroke="#334155" stroke-width="2"/>
    <text x="710" y="132" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="800" fill="#94A3B8">LIVE N8N WORKFLOW PIPELINE</text>

    <!-- Node 1 -->
    <rect x="710" y="162" width="468" height="90" rx="14" fill="#1E293B" stroke="#10B981" stroke-width="3"/>
    <text x="738" y="198" font-family="Segoe UI, Arial, sans-serif" font-size="21" font-weight="800" fill="#34D399">1. WhatsApp / Store Webhook</text>
    <text x="738" y="228" font-family="Segoe UI, Arial, sans-serif" font-size="15" fill="#CBD5E1">Captures new COD orders &amp; incoming chats in real time</text>

    <!-- Arrow 1 -->
    <line x1="944" y1="252" x2="944" y2="288" stroke="#64748B" stroke-width="4"/>

    <!-- Node 2 -->
    <rect x="710" y="288" width="468" height="90" rx="14" fill="#1E293B" stroke="#818CF8" stroke-width="3"/>
    <text x="738" y="324" font-family="Segoe UI, Arial, sans-serif" font-size="21" font-weight="800" fill="#A5B4FC">2. AI Agent (Gemini / OpenAI)</text>
    <text x="738" y="354" font-family="Segoe UI, Arial, sans-serif" font-size="15" fill="#CBD5E1">Scores leads 1–10 &amp; replies in English / Arabic / Urdu</text>

    <!-- Arrow 2 -->
    <line x1="944" y1="378" x2="944" y2="414" stroke="#64748B" stroke-width="4"/>

    <!-- Node 3 -->
    <rect x="710" y="414" width="468" height="90" rx="14" fill="#1E293B" stroke="#38BDF8" stroke-width="3"/>
    <text x="738" y="450" font-family="Segoe UI, Arial, sans-serif" font-size="21" font-weight="800" fill="#7DD3FC">3. Instant WhatsApp Reply</text>
    <text x="738" y="480" font-family="Segoe UI, Arial, sans-serif" font-size="15" fill="#CBD5E1">Sends COD confirmation or instant price estimate</text>

    <!-- Arrow 3 -->
    <line x1="944" y1="504" x2="944" y2="540" stroke="#64748B" stroke-width="4"/>

    <!-- Node 4 -->
    <rect x="710" y="540" width="468" height="90" rx="14" fill="#1E293B" stroke="#FBBF24" stroke-width="3"/>
    <text x="738" y="576" font-family="Segoe UI, Arial, sans-serif" font-size="21" font-weight="800" fill="#FDE68A">4. Google Sheets / CRM Sync</text>
    <text x="738" y="606" font-family="Segoe UI, Arial, sans-serif" font-size="15" fill="#CBD5E1">Logs every lead/order &amp; alerts sales rep on hot buyers</text>
  </g>
</svg>`;

await sharp(Buffer.from(gig1Svg)).resize(1280, 769).png().toFile(path.join(outDir, "gig-01-calculator-cover.png"));
await sharp(Buffer.from(gig2Svg)).resize(1280, 769).png().toFile(path.join(outDir, "gig-02-n8n-whatsapp-cover.png"));

const gig3Svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="769" viewBox="0 0 1280 769">
  <defs>
    <linearGradient id="bg3" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#090D1F"/>
      <stop offset="55%" stop-color="#172554"/>
      <stop offset="100%" stop-color="#0F172A"/>
    </linearGradient>
    <filter id="sh3" x="-10%" y="-10%" width="130%" height="130%">
      <feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#000000" flood-opacity="0.45"/>
    </filter>
  </defs>
  <rect width="1280" height="769" fill="url(#bg3)"/>
  <circle cx="1170" cy="90" r="210" fill="#38BDF8" fill-opacity="0.14"/>
  <circle cx="100" cy="700" r="180" fill="#6366F1" fill-opacity="0.16"/>

  <!-- Top pill -->
  <rect x="64" y="64" width="420" height="40" rx="20" fill="#0EA5E9" fill-opacity="0.22" stroke="#38BDF8" stroke-opacity="0.7"/>
  <text x="274" y="90" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="800" fill="#BAE6FD">7+ YRS SENIOR ENGINEER • 95+ LIGHTHOUSE</text>

  <!-- Headline -->
  <text x="64" y="182" font-family="Segoe UI, Arial, sans-serif" font-size="56" font-weight="900" fill="#ffffff">REACT &amp; NEXT.JS</text>
  <text x="64" y="246" font-family="Segoe UI, Arial, sans-serif" font-size="56" font-weight="900" fill="#38BDF8">SAAS WEB APPS</text>
  <text x="64" y="302" font-family="Segoe UI, Arial, sans-serif" font-size="31" font-weight="700" fill="#C7D2FE">Dashboards • Figma to Code • MERN APIs</text>

  <!-- Feature bullets -->
  <rect x="64" y="348" width="540" height="54" rx="12" fill="#ffffff" fill-opacity="0.09"/>
  <text x="88" y="382" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#ffffff">✓  Next.js App Router + TypeScript + Tailwind</text>

  <rect x="64" y="416" width="540" height="54" rx="12" fill="#ffffff" fill-opacity="0.09"/>
  <text x="88" y="450" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#ffffff">✓  Pixel-Perfect Figma to Responsive UI</text>

  <rect x="64" y="484" width="540" height="54" rx="12" fill="#ffffff" fill-opacity="0.09"/>
  <text x="88" y="518" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#ffffff">✓  Node.js / MongoDB / REST API Integration</text>

  <text x="64" y="596" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="700" fill="#94A3B8">REACT.JS  •  NEXT.JS  •  TYPESCRIPT  •  REDUX  •  TAILWIND</text>
  <rect x="64" y="628" width="325" height="56" rx="14" fill="#38BDF8"/>
  <text x="226" y="664" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="900" fill="#082F49">PRODUCTION READY CODE →</text>

  <!-- Right SaaS Dashboard Mockup -->
  <g filter="url(#sh3)">
    <rect x="670" y="76" width="546" height="616" rx="20" fill="#0F172A" stroke="#334155" stroke-width="2"/>
    <!-- Window bar -->
    <rect x="670" y="76" width="546" height="48" rx="20" fill="#1E293B"/>
    <rect x="670" y="102" width="546" height="22" fill="#1E293B"/>
    <circle cx="702" cy="100" r="7" fill="#EF4444"/>
    <circle cx="726" cy="100" r="7" fill="#F59E0B"/>
    <circle cx="750" cy="100" r="7" fill="#10B981"/>
    <text x="943" y="106" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="700" fill="#94A3B8">SaaS Analytics &amp; Admin Dashboard</text>

    <!-- KPI Row -->
    <rect x="696" y="148" width="156" height="92" rx="12" fill="#1E293B" stroke="#38BDF8" stroke-width="2"/>
    <text x="714" y="176" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="600" fill="#94A3B8">LIGHTHOUSE</text>
    <text x="714" y="220" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="900" fill="#34D399">98/100</text>

    <rect x="866" y="148" width="156" height="92" rx="12" fill="#1E293B" stroke="#334155" stroke-width="2"/>
    <text x="884" y="176" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="600" fill="#94A3B8">ACTIVE USERS</text>
    <text x="884" y="220" font-family="Segoe UI, Arial, sans-serif" font-size="32" font-weight="900" fill="#ffffff">500K+</text>

    <rect x="1036" y="148" width="156" height="92" rx="12" fill="#1E293B" stroke="#334155" stroke-width="2"/>
    <text x="1054" y="176" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="600" fill="#94A3B8">FCP SPEED</text>
    <text x="1054" y="220" font-family="Segoe UI, Arial, sans-serif" font-size="32" font-weight="900" fill="#38BDF8">-45%</text>

    <!-- Chart panel -->
    <rect x="696" y="260" width="496" height="204" rx="14" fill="#1E293B" stroke="#334155" stroke-width="2"/>
    <text x="720" y="294" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="800" fill="#E2E8F0">Real-Time Revenue &amp; Conversion Metrics</text>
    <rect x="726" y="388" width="38" height="54" rx="6" fill="#38BDF8" fill-opacity="0.55"/>
    <rect x="784" y="362" width="38" height="80" rx="6" fill="#38BDF8" fill-opacity="0.7"/>
    <rect x="842" y="374" width="38" height="68" rx="6" fill="#38BDF8" fill-opacity="0.65"/>
    <rect x="900" y="336" width="38" height="106" rx="6" fill="#6366F1"/>
    <rect x="958" y="320" width="38" height="122" rx="6" fill="#818CF8"/>
    <rect x="1016" y="302" width="38" height="140" rx="6" fill="#34D399"/>
    <rect x="1074" y="286" width="38" height="156" rx="6" fill="#10B981"/>
    <rect x="1132" y="310" width="38" height="132" rx="6" fill="#38BDF8"/>

    <!-- Tech rows -->
    <rect x="696" y="484" width="496" height="56" rx="12" fill="#1E293B"/>
    <text x="720" y="519" font-family="Segoe UI, Arial, sans-serif" font-size="17" font-weight="700" fill="#E2E8F0">Modular Component Library + Clean TypeScript</text>
    <rect x="1116" y="498" width="60" height="28" rx="14" fill="#10B981" fill-opacity="0.25"/>
    <text x="1146" y="517" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="800" fill="#34D399">LIVE</text>

    <rect x="696" y="554" width="496" height="56" rx="12" fill="#1E293B"/>
    <text x="720" y="589" font-family="Segoe UI, Arial, sans-serif" font-size="17" font-weight="700" fill="#E2E8F0">REST API / Auth / Role-Based Admin Tables</text>
    <rect x="1116" y="568" width="60" height="28" rx="14" fill="#38BDF8" fill-opacity="0.25"/>
    <text x="1146" y="587" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="800" fill="#7DD3FC">API</text>

    <rect x="696" y="624" width="496" height="44" rx="10" fill="#4F46E5"/>
    <text x="944" y="652" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="17" font-weight="800" fill="#ffffff">Deployed on Vercel / AWS • 100% Responsive</text>
  </g>
</svg>`;

const gig4Svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="769" viewBox="0 0 1280 769">
  <defs>
    <linearGradient id="bg4" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1E1B4B"/>
      <stop offset="50%" stop-color="#31104F"/>
      <stop offset="100%" stop-color="#0F172A"/>
    </linearGradient>
    <filter id="sh4" x="-10%" y="-10%" width="130%" height="130%">
      <feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#000000" flood-opacity="0.45"/>
    </filter>
  </defs>
  <rect width="1280" height="769" fill="url(#bg4)"/>
  <circle cx="1170" cy="95" r="200" fill="#EC4899" fill-opacity="0.16"/>
  <circle cx="100" cy="690" r="180" fill="#8B5CF6" fill-opacity="0.18"/>

  <!-- Top pill -->
  <rect x="64" y="64" width="420" height="40" rx="20" fill="#EC4899" fill-opacity="0.24" stroke="#F472B6" stroke-opacity="0.7"/>
  <text x="274" y="90" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="800" fill="#FBCFE8">ARCHITECT OF 500K+ MAU DESIGN EDITORS</text>

  <!-- Headline -->
  <text x="64" y="182" font-family="Segoe UI, Arial, sans-serif" font-size="54" font-weight="900" fill="#ffffff">CANVA-STYLE</text>
  <text x="64" y="246" font-family="Segoe UI, Arial, sans-serif" font-size="54" font-weight="900" fill="#F472B6">CANVAS EDITORS</text>
  <text x="64" y="302" font-family="Segoe UI, Arial, sans-serif" font-size="30" font-weight="700" fill="#DDD6FE">&amp; Custom Interactive React Web Tools</text>

  <!-- Feature bullets -->
  <rect x="64" y="348" width="540" height="54" rx="12" fill="#ffffff" fill-opacity="0.09"/>
  <text x="88" y="382" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#ffffff">✓  Drag, Resize, Rotate, Undo/Redo &amp; Layers</text>

  <rect x="64" y="416" width="540" height="54" rx="12" fill="#ffffff" fill-opacity="0.09"/>
  <text x="88" y="450" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#ffffff">✓  Custom Fonts, Colors, SVG &amp; Image Upload</text>

  <rect x="64" y="484" width="540" height="54" rx="12" fill="#ffffff" fill-opacity="0.09"/>
  <text x="88" y="518" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#ffffff">✓  High-Res PNG / SVG / Print-Ready PDF Export</text>

  <text x="64" y="596" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="700" fill="#CBD5E1">LOGO MAKERS • PRINT CUSTOMIZERS • POSTER &amp; RESUME TOOLS</text>
  <rect x="64" y="628" width="335" height="56" rx="14" fill="#F472B6"/>
  <text x="231" y="664" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="900" fill="#4A044E">CUSTOM REACT ENGINE →</text>

  <!-- Right Interactive Editor Mockup -->
  <g filter="url(#sh4)">
    <rect x="670" y="76" width="546" height="616" rx="20" fill="#0F172A" stroke="#475569" stroke-width="2"/>
    <!-- Top toolbar -->
    <rect x="670" y="76" width="546" height="54" rx="20" fill="#1E293B"/>
    <rect x="670" y="106" width="546" height="24" fill="#1E293B"/>
    <text x="698" y="110" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="800" fill="#F8FAFC">Design Studio Engine</text>
    <rect x="1086" y="88" width="110" height="32" rx="8" fill="#EC4899"/>
    <text x="1141" y="110" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="800" fill="#ffffff">Export SVG</text>

    <!-- Left tools sidebar -->
    <rect x="688" y="148" width="96" height="524" rx="12" fill="#1E293B"/>
    <rect x="702" y="166" width="68" height="48" rx="8" fill="#8B5CF6"/>
    <text x="736" y="196" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="800" fill="#ffffff">TEXT</text>
    <rect x="702" y="226" width="68" height="48" rx="8" fill="#334155"/>
    <text x="736" y="256" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="700" fill="#CBD5E1">ICONS</text>
    <rect x="702" y="286" width="68" height="48" rx="8" fill="#334155"/>
    <text x="736" y="316" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="700" fill="#CBD5E1">SHAPES</text>
    <rect x="702" y="346" width="68" height="48" rx="8" fill="#334155"/>
    <text x="736" y="376" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="700" fill="#CBD5E1">LAYERS</text>
    <rect x="702" y="406" width="68" height="48" rx="8" fill="#334155"/>
    <text x="736" y="436" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="700" fill="#CBD5E1">UPLOAD</text>

    <!-- Canvas workspace -->
    <rect x="802" y="148" width="396" height="400" rx="14" fill="#ffffff"/>
    <!-- Selected vector graphic box with transform handles -->
    <rect x="860" y="210" width="280" height="170" rx="10" fill="#F5F3FF" stroke="#8B5CF6" stroke-width="3" stroke-dasharray="8 5"/>
    <circle cx="860" cy="210" r="7" fill="#ffffff" stroke="#8B5CF6" stroke-width="3"/>
    <circle cx="1140" cy="210" r="7" fill="#ffffff" stroke="#8B5CF6" stroke-width="3"/>
    <circle cx="860" cy="380" r="7" fill="#ffffff" stroke="#8B5CF6" stroke-width="3"/>
    <circle cx="1140" cy="380" r="7" fill="#ffffff" stroke="#8B5CF6" stroke-width="3"/>
    <circle cx="1000" cy="182" r="8" fill="#EC4899"/>
    <line x1="1000" y1="190" x2="1000" y2="210" stroke="#EC4899" stroke-width="3"/>

    <!-- Logo emblem inside selection -->
    <polygon points="1000,235 1034,295 966,295" fill="#8B5CF6"/>
    <circle cx="1000" cy="276" r="14" fill="#EC4899"/>
    <text x="1000" y="346" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="900" fill="#1E1B4B">YOUR BRAND</text>

    <!-- Color palette strip on canvas -->
    <circle cx="916" cy="462" r="16" fill="#8B5CF6"/>
    <circle cx="958" cy="462" r="16" fill="#EC4899"/>
    <circle cx="1000" cy="462" r="16" fill="#0EA5E9"/>
    <circle cx="1042" cy="462" r="16" fill="#10B981"/>
    <circle cx="1084" cy="462" r="16" fill="#0F172A"/>
    <text x="1000" y="514" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="700" fill="#64748B">60 FPS Drag • Rotate • Snap Grid • SVG Layers</text>

    <!-- Bottom layers bar -->
    <rect x="802" y="566" width="396" height="106" rx="12" fill="#1E293B"/>
    <text x="824" y="596" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="800" fill="#94A3B8">ACTIVE LAYERS (REDUX STATE)</text>
    <rect x="824" y="612" width="110" height="40" rx="8" fill="#8B5CF6" fill-opacity="0.3" stroke="#A78BFA"/>
    <text x="879" y="637" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="700" fill="#E9D5FF">SVG Icon</text>
    <rect x="946" y="612" width="110" height="40" rx="8" fill="#EC4899" fill-opacity="0.3" stroke="#F472B6"/>
    <text x="1001" y="637" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="700" fill="#FCE7F3">Brand Title</text>
    <rect x="1068" y="612" width="110" height="40" rx="8" fill="#334155"/>
    <text x="1123" y="637" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="700" fill="#CBD5E1">Background</text>
  </g>
</svg>`;

await sharp(Buffer.from(gig3Svg)).resize(1280, 769).png().toFile(path.join(outDir, "gig-03-react-nextjs-cover.png"));
await sharp(Buffer.from(gig4Svg)).resize(1280, 769).png().toFile(path.join(outDir, "gig-04-canvas-editor-cover.png"));

console.log("Generated Fiverr gig covers (1280x769) in", outDir);
