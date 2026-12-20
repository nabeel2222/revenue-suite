import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const extRoot = path.resolve(__dirname, "..");
const repoRoot = path.resolve(extRoot, "../..");
const distDir = path.join(extRoot, "dist");
const iconsDir = path.join(distDir, "icons");

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(iconsDir, { recursive: true });

// 1. Generate trademark-safe Indigo/Emerald document + lightning PNG icons at exact 16, 48, 128 px
const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#4F46E5"/>
      <stop offset="100%" stop-color="#0F766E"/>
    </linearGradient>
  </defs>
  <rect width="128" height="128" rx="28" fill="url(#bg)"/>
  <path d="M36 26h38l18 18v58a6 6 0 0 1-6 6H36a6 6 0 0 1-6-6V32a6 6 0 0 1 6-6z" fill="#ffffff" fill-opacity="0.96"/>
  <path d="M74 26v18h18z" fill="#c7d2fe"/>
  <rect x="40" y="54" width="32" height="6" rx="3" fill="#94a3b8"/>
  <rect x="40" y="66" width="24" height="6" rx="3" fill="#cbd5e1"/>
  <path d="M75 58L60 80h11l-4 18 17-24H73l2-16z" fill="#4F46E5"/>
</svg>`;

for (const size of [16, 48, 128]) {
  await sharp(Buffer.from(iconSvg))
    .resize(size, size)
    .png()
    .toFile(path.join(iconsDir, `icon-${size}.png`));
}

// 2. Bundle service-worker.ts and sidepanel.ts cleanly with esbuild (no eval, no remote code, no source maps)
const aliasPlugin = {
  name: "quote-core-alias",
  setup(b) {
    b.onResolve({ filter: /^@quote-core$/ }, () => ({
      path: path.join(repoRoot, "packages/quote-core/src/index.ts"),
    }));
  },
};

await build({
  entryPoints: [
    path.join(extRoot, "src/service-worker.ts"),
    path.join(extRoot, "src/sidepanel.ts"),
  ],
  outdir: distDir,
  bundle: true,
  format: "esm",
  target: ["chrome120"],
  minify: true,
  sourcemap: false,
  plugins: [aliasPlugin],
});

// 3. Copy manifest and static HTML/CSS
fs.copyFileSync(path.join(extRoot, "manifest.json"), path.join(distDir, "manifest.json"));
fs.copyFileSync(path.join(extRoot, "src/sidepanel.html"), path.join(distDir, "sidepanel.html"));
fs.copyFileSync(path.join(extRoot, "src/sidepanel.css"), path.join(distDir, "sidepanel.css"));

console.log(`Built QuoteCraft MV3 Chrome Extension -> ${distDir}`);
