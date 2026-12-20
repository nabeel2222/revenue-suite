// Zero-flag Node ESM CLI to mint offline-verifiable QuoteCraft Pro license keys.
// Usage: node apps/quickquote-extension/scripts/generate-license.mjs [count] [prefix]

function computeLicenseChecksum(payload) {
  const clean = payload.toUpperCase().replace(/[^A-Z0-9]/g, "");
  let hash = 0x811c9dc5;
  const combined = `${clean}:QUOTECRAFT-PRO-2026`;
  for (let i = 0; i < combined.length; i++) {
    hash ^= combined.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash.toString(36).toUpperCase().padStart(4, "0").slice(-4);
}

function generateProLicenseKey(seed) {
  const raw = seed.toUpperCase().replace(/[^A-Z0-9]/g, "").padEnd(8, "X").slice(0, 8);
  const seg1 = raw.slice(0, 4);
  const seg2 = raw.slice(4, 8);
  const check = computeLicenseChecksum(`${seg1}${seg2}`);
  return `QCPRO-${seg1}-${seg2}-${check}`;
}

const count = Math.max(1, Math.min(100, parseInt(process.argv[2] || "5", 10)));
const prefix = (process.argv[3] || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 4);

for (let i = 0; i < count; i++) {
  const rand = Math.random().toString(36).slice(2, 10).toUpperCase();
  const seed = `${prefix}${rand}`.slice(0, 8);
  console.log(generateProLicenseKey(seed));
}
