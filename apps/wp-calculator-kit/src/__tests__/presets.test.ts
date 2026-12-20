import { describe, expect, it } from "vitest";
import { PDFDocument } from "pdf-lib";
import { generateBrandedQuotePdf } from "@quote-core";
import { CALCULATOR_PRESETS } from "../presets";

describe("wp-calculator-kit presets", () => {
  it("computes accurate solar system sizing and payback", () => {
    const res = CALCULATOR_PRESETS["solar-quote"].compute(
      { monthlyUnits: 750, panelWatts: "585", tariffPerUnit: 0.2, costPerKw: 2200, sunHours: 5 },
      "USD"
    );
    expect(res.metrics.length).toBe(6);
    expect(res.headlineValue).toContain("$");
    expect(res.metrics[0].value).toContain("kW");
  });

  it("computes SaaS ROI business case cleanly", () => {
    const res = CALCULATOR_PRESETS["saas-roi"].compute(
      { teamSize: 10, hoursSavedPerWeek: 5, hourlyRate: 40, packageTier: "growth" },
      "USD"
    );
    expect(res.metrics[0].value).toBe("$96,000.00");
    expect(res.metrics[1].value).toContain("%");
  });

  it("computes contractor instant estimate with rush fee and builds valid PDF", async () => {
    const res = CALCULATOR_PRESETS["contractor-estimate"].compute(
      { areaSqFt: 1000, finishGrade: "standard", addRemoval: "yes", timeline: "rush" },
      "USD"
    );
    // 1000 * 32 = 32000 + 950 = 32950 + 10% (3295) = 36245
    expect(res.headlineValue).toBe("$36,245.00");

    const pdfBytes = await generateBrandedQuotePdf({
      documentType: "ESTIMATE",
      quoteRef: "EST-TEST-01",
      issueDate: "2026-12-21",
      brand: { companyName: "PrimeCraft", primaryColor: "#1D4ED8", currency: "USD" },
      customer: { name: "Test Client" },
      metrics: res.metrics,
      notes: res.assumptions,
    });
    const doc = await PDFDocument.load(pdfBytes);
    expect(doc.getPageCount()).toBe(1);
  });
});
