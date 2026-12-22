import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const docsDir = path.join(rootDir, "docs");
const extDistDir = path.join(rootDir, "apps/quickquote-extension/dist");
const wpDistDir = path.join(rootDir, "apps/wp-calculator-kit/dist");

if (!fs.existsSync(path.join(extDistDir, "sidepanel.html"))) {
  throw new Error("Run `npm run build:all` before `npm run build:pages`.");
}

fs.rmSync(docsDir, { recursive: true, force: true });
fs.mkdirSync(path.join(docsDir, "ext/icons"), { recursive: true });

// 1. Copy public demo assets (NEVER copy paid .zip packages into public docs/)
for (const f of ["sidepanel.html", "sidepanel.css", "sidepanel.js"]) {
  fs.copyFileSync(path.join(extDistDir, f), path.join(docsDir, "ext", f));
}
for (const icon of ["icon-16.png", "icon-48.png", "icon-128.png"]) {
  fs.copyFileSync(path.join(extDistDir, "icons", icon), path.join(docsDir, "ext/icons", icon));
}
fs.copyFileSync(path.join(wpDistDir, "quote-widget.js"), path.join(docsDir, "quote-widget.js"));

// 2. Build relative-path GitHub Pages index.html from demo-hub.html
const demoSource = fs.readFileSync(path.join(rootDir, "demo-hub.html"), "utf8");
const pagesIndex = demoSource
  .replace('src="/apps/quickquote-extension/dist/sidepanel.html"', 'src="./ext/sidepanel.html"')
  .replace('src="/apps/wp-calculator-kit/dist/quote-widget.js"', 'src="./quote-widget.js"')
  .replace(
    'Try Pro Key: QCPRO-GUMF-T5O6-XTTJ',
    '100% Offline • Free + Pro Tier'
  )
  .replace(
    "</header>",
    `  <a href="./privacy.html" style="color:#94a3b8;font-size:12px;text-decoration:none;">Privacy Policy</a>\n    </header>`
  );
fs.writeFileSync(path.join(docsDir, "index.html"), pagesIndex, "utf8");

// 3. Generate public Chrome Web Store Privacy Policy page (docs/privacy.html)
const privacyHtml = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Privacy Policy — QuoteCraft PDF</title>
    <style>
      body {
        margin: 0;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;
        background: #f8fafc;
        color: #0f172a;
        line-height: 1.65;
        padding: 40px 16px;
      }
      main {
        max-width: 720px;
        margin: 0 auto;
        background: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 14px;
        padding: 32px;
        box-shadow: 0 8px 24px rgba(15, 23, 42, 0.05);
      }
      h1 { margin: 0 0 6px; font-size: 26px; }
      .meta { color: #64748b; font-size: 13px; margin: 0 0 24px; }
      h2 { font-size: 17px; margin: 24px 0 8px; color: #1e293b; }
      p, li { font-size: 14.5px; color: #334155; }
      .badge {
        display: inline-block;
        background: #dcfce7;
        color: #166534;
        font-size: 12px;
        font-weight: 700;
        padding: 4px 10px;
        border-radius: 999px;
        margin-bottom: 14px;
      }
      a { color: #4f46e5; }
    </style>
  </head>
  <body>
    <main>
      <span class="badge">100% Local &amp; Offline — Zero Data Collected</span>
      <h1>Privacy Policy — QuoteCraft – PDF Quote &amp; Invoice for WhatsApp</h1>
      <p class="meta">Effective Date: December 21, 2026 &nbsp;|&nbsp; Last Updated: December 22, 2026</p>

      <p>
        <strong>QuoteCraft – PDF Quote &amp; Invoice for WhatsApp</strong> ("the Extension") is designed to operate
        100% locally inside your web browser. We respect your privacy and do not operate tracking servers.
      </p>

      <h2>1. Data Collection</h2>
      <p>
        We do <strong>not</strong> collect, read, track, sell, or transmit any personally identifiable information,
        browsing history, WhatsApp messages, website content, or customer quotation data to any external server.
      </p>

      <h2>2. Local Device Storage</h2>
      <p>
        Your business name, contact details, brand color, optional uploaded company logo, saved product catalog,
        daily quote counter, and Pro license status are stored strictly on your local device using browser storage
        so your settings persist between sessions. You can remove all saved data at any time by uninstalling the Extension.
      </p>

      <h2>3. Permissions Explained</h2>
      <ul>
        <li><strong>Side Panel:</strong> Opens the QuoteCraft quote and invoice builder beside your active browser tab.</li>
        <li><strong>Storage:</strong> Saves your brand profile, catalog items, and preferences locally on your device.</li>
      </ul>
      <p>The Extension requests zero website host permissions and never inspects or modifies third-party webpages.</p>

      <h2>4. Third-Party Services</h2>
      <p>
        The Extension contains no third-party analytics, advertising SDKs, or remote code execution. Only if you
        optionally enter a Gumroad Pro license key and click "Activate Pro", the Extension sends that license key
        to Gumroad's public license verification API (<code>api.gumroad.com</code>) to validate your purchase.
        When you click "Send on WhatsApp", your browser opens a standard <code>wa.me</code> link directly with your quote summary.
      </p>

      <h2>5. Trademark Disclaimer</h2>
      <p>
        QuoteCraft is an independent productivity tool and is not affiliated with, endorsed by, or sponsored by
        WhatsApp LLC or Meta Platforms, Inc.
      </p>

      <h2>6. Contact &amp; Support</h2>
      <p>
        For privacy questions or support, please open an issue at
        <a href="https://github.com/nabeel2222/revenue-suite/issues" rel="noopener">github.com/nabeel2222/revenue-suite/issues</a>
        or visit the <a href="./index.html">Live Interactive Demo</a>.
      </p>
    </main>
  </body>
</html>
`;
fs.writeFileSync(path.join(docsDir, "privacy.html"), privacyHtml, "utf8");
fs.writeFileSync(path.join(docsDir, ".nojekyll"), "", "utf8");

console.log(`Built GitHub Pages bundle -> ${docsDir}`);
