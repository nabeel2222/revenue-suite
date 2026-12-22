import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outPath = path.resolve(__dirname, "../store-assets/gumroad-thumb-600x600.png");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#312E81"/>
      <stop offset="50%" stop-color="#4F46E5"/>
      <stop offset="100%" stop-color="#0F766E"/>
    </linearGradient>
  </defs>
  <rect width="600" height="600" fill="url(#g)"/>
  <circle cx="520" cy="80" r="140" fill="#ffffff" fill-opacity="0.07"/>
  <circle cx="80" cy="530" r="120" fill="#14B8A6" fill-opacity="0.18"/>
  <rect x="210" y="88" width="180" height="180" rx="40" fill="#ffffff" fill-opacity="0.14" stroke="#ffffff" stroke-opacity="0.3" stroke-width="2"/>
  <path d="M255 124h58l32 32v76a10 10 0 0 1-10 10h-80a10 10 0 0 1-10-10v-98a10 10 0 0 1 10-10z" fill="#ffffff"/>
  <path d="M313 124v32h32z" fill="#C7D2FE"/>
  <path d="M312 166l-24 34h17l-6 28 28-38h-17l2-24z" fill="#4F46E5"/>
  <text x="300" y="342" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="48" font-weight="800" fill="#ffffff">QuoteCraft Pro</text>
  <text x="300" y="392" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="700" fill="#5EEAD4">PDF Quotes &amp; Invoices</text>
  <text x="300" y="430" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="600" fill="#E2E8F0">For WhatsApp Web &amp; Chrome</text>
  <rect x="145" y="476" width="310" height="54" rx="27" fill="#ffffff" fill-opacity="0.18" stroke="#ffffff" stroke-opacity="0.3"/>
  <text x="300" y="511" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="21" font-weight="800" fill="#ffffff">LIFETIME PRO LICENSE</text>
</svg>`;

await sharp(Buffer.from(svg)).resize(600, 600).png().toFile(outPath);
console.log("Created 600x600 Gumroad thumbnail ->", outPath);
