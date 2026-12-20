import { describe, expect, it } from "vitest";
import { PDFDocument } from "pdf-lib";
import {
  buildWhatsAppDeepLink,
  buildWhatsAppQuoteMessage,
  computeQuoteTotals,
  formatCurrency,
  generateBrandedQuotePdf,
  generateProLicenseKey,
  sanitizeHexColor,
  verifyProLicenseKey,
} from "../index";

describe("quote-core math & formatting", () => {
  it("computes subtotal, discount, tax, and grand total accurately", () => {
    const totals = computeQuoteTotals(
      [
        { id: "1", name: "5kW Solar Package", quantity: 1, unitPrice: 650000 },
        { id: "2", name: "Net Metering Filing", quantity: 1, unitPrice: 50000 },
      ],
      10, // 10% discount -> 70,000 off -> 630,000
      5 // 5% tax -> 31,500 -> 661,500
    );

    expect(totals.subtotal).toBe(700000);
    expect(totals.discountAmount).toBe(70000);
    expect(totals.taxAmount).toBe(31500);
    expect(totals.grandTotal).toBe(661500);
  });

  it("formats multiple currencies cleanly", () => {
    expect(formatCurrency(1250.5, "USD")).toBe("$1,250.50");
    expect(formatCurrency(650000, "PKR")).toBe("Rs 650,000");
    expect(formatCurrency(4500, "AED")).toBe("AED 4,500.00");
  });

  it("sanitizes hex colors and rejects invalid input", () => {
    expect(sanitizeHexColor("#0f766e")).toBe("#0F766E");
    expect(sanitizeHexColor("#abc")).toBe("#AABBCC");
    expect(sanitizeHexColor("javascript:alert(1)")).toBe("#4F46E5");
  });

  it("generates and verifies offline Pro license keys", () => {
    const key = generateProLicenseKey("CLIENT01");
    expect(key).toMatch(/^QCPRO-CLIE-NT01-[A-Z0-9]{4}$/);
    expect(verifyProLicenseKey(key)).toBe(true);
    expect(verifyProLicenseKey("QCPRO-CLIE-NT01-0000")).toBe(false);
    expect(verifyProLicenseKey("INVALID-KEY")).toBe(false);
  });

  it("builds WhatsApp formatted quote summary and wa.me deep link", () => {
    const msg = buildWhatsAppQuoteMessage({
      documentType: "QUOTATION",
      quoteRef: "QC-261221-1001",
      issueDate: "2026-12-21",
      validDays: 7,
      brand: {
        companyName: "SunPeak Solar",
        primaryColor: "#0F766E",
        currency: "PKR",
        phone: "+92 300 1234567",
      },
      customer: { name: "Ali Raza", city: "Lahore" },
      items: [{ id: "a", name: "10kW Hybrid System", quantity: 1, unitPrice: 1350000 }],
    });
    expect(msg).toContain("*SunPeak Solar — Quotation #QC-261221-1001*");
    expect(msg).toContain("Rs 1,350,000");
    const link = buildWhatsAppDeepLink("+92 300 1234567", msg);
    expect(link.startsWith("https://wa.me/923001234567?text=")).toBe(true);
  });
});

describe("quote-core branded PDF generation", () => {
  it("generates a valid, loadable A4 PDF with line items and handles emojis safely", async () => {
    const bytes = await generateBrandedQuotePdf({
      documentType: "QUOTATION",
      quoteRef: "QC-261221-7777",
      issueDate: "2026-12-21",
      validDays: 14,
      brand: {
        companyName: "SunPeak Solar ⚡",
        tagline: "Tier-1 N-Type Turnkey EPC",
        primaryColor: "#0F766E",
        currency: "USD",
        phone: "+1 555 010 2020",
        email: "sales@sunpeak.example",
        paymentNote: "50% booking deposit, 50% on commissioning",
      },
      customer: { name: "Sarah Jenkins", phone: "+1 555 999 0000", city: "Austin, TX" },
      items: [
        { id: "1", name: "8.4 kW Solar Array (20x 420W)", description: "Tier-1 Bifacial Modules", quantity: 1, unitPrice: 14800 },
        { id: "2", name: "Hybrid Inverter + Smart Meter", quantity: 1, unitPrice: 3200 },
      ],
      discountPercent: 5,
      taxPercent: 8.25,
      notes: ["Includes 25-year panel performance warranty."],
      showWatermark: false,
    });

    const header = Buffer.from(bytes.slice(0, 5)).toString("utf8");
    expect(header).toBe("%PDF-");
    expect(bytes.length).toBeGreaterThan(1500);

    const parsed = await PDFDocument.load(bytes);
    expect(parsed.getPageCount()).toBe(1);
  });

  it("generates a valid PDF when using calculator KPI metric cards", async () => {
    const bytes = await generateBrandedQuotePdf({
      documentType: "ESTIMATE",
      quoteRef: "EST-261221-9001",
      issueDate: "2026-12-21",
      brand: {
        companyName: "Apex Remodeling",
        primaryColor: "#1D4ED8",
        currency: "USD",
      },
      customer: { name: "David Kim", email: "david@example.com" },
      metrics: [
        { label: "Estimated Turnkey Total", value: "$18,400", highlight: true },
        { label: "Project Area", value: "1,200 sq ft" },
        { label: "Material Tier", value: "Premium Quartz" },
        { label: "Est. Timeline", value: "3–4 Weeks" },
      ],
      showWatermark: true,
    });

    const parsed = await PDFDocument.load(bytes);
    expect(parsed.getPageCount()).toBe(1);
  });
});
