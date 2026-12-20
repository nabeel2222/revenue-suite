import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const WORKFLOW_DIR = path.resolve(__dirname, "../workflows");
const WORKFLOW_FILES = [
  "01-whatsapp-cod-order-verifier.json",
  "02-ai-lead-qualifier-quote-bot.json",
];

describe("n8n WhatsApp workflow templates", () => {
  for (const filename of WORKFLOW_FILES) {
    it(`validates n8n schema, node links, and secret hygiene for ${filename}`, () => {
      const raw = fs.readFileSync(path.join(WORKFLOW_DIR, filename), "utf8");
      const wf = JSON.parse(raw);

      expect(typeof wf.name).toBe("string");
      expect(Array.isArray(wf.nodes)).toBe(true);
      expect(wf.nodes.length).toBeGreaterThanOrEqual(5);
      expect(typeof wf.connections).toBe("object");

      const nodeNames = new Set(wf.nodes.map((n: { name: string }) => n.name));
      for (const [source, targets] of Object.entries(wf.connections)) {
        expect(nodeNames.has(source)).toBe(true);
        const mainBranches = (targets as { main?: Array<Array<{ node: string }>> }).main || [];
        for (const branch of mainBranches) {
          for (const edge of branch) {
            expect(nodeNames.has(edge.node)).toBe(true);
          }
        }
      }

      // Ensure zero hardcoded API tokens or Meta secrets
      expect(raw).not.toMatch(/EAAG[A-Za-z0-9]{20,}/);
      expect(raw).not.toMatch(/AIza[0-9A-Za-z-_]{30,}/);
      expect(raw).not.toMatch(/sk-[A-Za-z0-9]{20,}/);
    });
  }
});
