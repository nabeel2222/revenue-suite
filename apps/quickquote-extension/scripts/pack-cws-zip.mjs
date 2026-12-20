import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { collectDirEntries, createZipBuffer } from "../../../scripts/zip-utils.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const extRoot = path.resolve(__dirname, "..");
const distDir = path.join(extRoot, "dist");
const outDir = path.join(extRoot, "dist-zip");

if (!fs.existsSync(path.join(distDir, "manifest.json"))) {
  throw new Error("Extension dist/ not found. Run `npm run build:extension` first.");
}

const manifest = JSON.parse(fs.readFileSync(path.join(distDir, "manifest.json"), "utf8"));
const entries = collectDirEntries(distDir, {
  exclude: [".git", "node_modules", ".env", "CHROMEWEBSTORE.md", ".DS_Store"],
});

fs.mkdirSync(outDir, { recursive: true });
const zipPath = path.join(outDir, `quotecraft-pdf-cws-v${manifest.version}.zip`);
const zipBuffer = createZipBuffer(entries);
fs.writeFileSync(zipPath, zipBuffer);

console.log(`Packaged Chrome Web Store ZIP (${entries.length} files, ${zipBuffer.length} bytes) -> ${zipPath}`);
