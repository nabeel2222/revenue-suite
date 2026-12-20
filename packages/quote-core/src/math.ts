import type { CurrencyCode, QuoteDocumentInput, QuoteLineItem, QuoteTotals } from "./types";

const CURRENCY_META: Record<CurrencyCode, { symbol: string; decimals: number }> = {
  USD: { symbol: "$", decimals: 2 },
  PKR: { symbol: "Rs ", decimals: 0 },
  AED: { symbol: "AED ", decimals: 2 },
  GBP: { symbol: "£", decimals: 2 },
  EUR: { symbol: "€", decimals: 2 },
  SAR: { symbol: "SAR ", decimals: 2 },
};

export function sanitizeHexColor(hex: string, fallback = "#4F46E5"): string {
  const trimmed = (hex || "").trim();
  if (/^#[0-9a-fA-F]{6}$/.test(trimmed)) return trimmed.toUpperCase();
  if (/^#[0-9a-fA-F]{3}$/.test(trimmed)) {
    const r = trimmed[1];
    const g = trimmed[2];
    const b = trimmed[3];
    return `#${r}${r}${g}${g}${b}${b}`.toUpperCase();
  }
  return fallback;
}

export function hexToRgbNormalized(hex: string): { r: number; g: number; b: number } {
  const safe = sanitizeHexColor(hex);
  const intVal = parseInt(safe.slice(1), 16);
  return {
    r: ((intVal >> 16) & 255) / 255,
    g: ((intVal >> 8) & 255) / 255,
    b: (intVal & 255) / 255,
  };
}

export function formatCurrency(amount: number, currency: CurrencyCode = "USD"): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  const meta = CURRENCY_META[currency] || CURRENCY_META.USD;
  const formatted = Math.abs(safeAmount).toLocaleString("en-US", {
    minimumFractionDigits: meta.decimals,
    maximumFractionDigits: meta.decimals,
  });
  const sign = safeAmount < 0 ? "-" : "";
  return `${sign}${meta.symbol}${formatted}`;
}

export function computeQuoteTotals(
  items: QuoteLineItem[],
  discountPercent = 0,
  taxPercent = 0
): QuoteTotals {
  const safeDiscount = Math.min(100, Math.max(0, Number.isFinite(discountPercent) ? discountPercent : 0));
  const safeTax = Math.min(100, Math.max(0, Number.isFinite(taxPercent) ? taxPercent : 0));

  const subtotal = items.reduce((sum, item) => {
    const qty = Math.max(0, Number.isFinite(item.quantity) ? item.quantity : 0);
    const price = Math.max(0, Number.isFinite(item.unitPrice) ? item.unitPrice : 0);
    return sum + qty * price;
  }, 0);

  const discountAmount = (subtotal * safeDiscount) / 100;
  const taxableBase = Math.max(0, subtotal - discountAmount);
  const taxAmount = (taxableBase * safeTax) / 100;
  const grandTotal = taxableBase + taxAmount;

  return {
    subtotal: roundMoney(subtotal),
    discountPercent: safeDiscount,
    discountAmount: roundMoney(discountAmount),
    taxPercent: safeTax,
    taxAmount: roundMoney(taxAmount),
    grandTotal: roundMoney(grandTotal),
  };
}

function roundMoney(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

export function generateQuoteRef(prefix = "QC", now = new Date()): string {
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const rand = String(Math.floor(1000 + Math.random() * 9000));
  return `${prefix}-${yy}${mm}${dd}-${rand}`;
}

export function formatIsoDate(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function sanitizePhoneDigits(phone: string): string {
  return (phone || "").replace(/[^\d]/g, "");
}

export function buildWhatsAppQuoteMessage(input: QuoteDocumentInput): string {
  const lines: string[] = [];
  const docLabel = input.documentType === "INVOICE" ? "Invoice" : input.documentType === "ESTIMATE" ? "Estimate" : "Quotation";
  lines.push(`*${input.brand.companyName || "Business"} — ${docLabel} #${input.quoteRef}*`);
  if (input.customer.name) {
    lines.push(`Prepared for: ${input.customer.name}${input.customer.city ? ` (${input.customer.city})` : ""}`);
  }
  lines.push(`Date: ${input.issueDate}`);
  lines.push("");

  if (input.items && input.items.length > 0) {
    const totals = computeQuoteTotals(input.items, input.discountPercent, input.taxPercent);
    for (const item of input.items) {
      const lineTotal = item.quantity * item.unitPrice;
      lines.push(
        `• ${item.name} (${item.quantity} × ${formatCurrency(item.unitPrice, input.brand.currency)}) = *${formatCurrency(lineTotal, input.brand.currency)}*`
      );
    }
    lines.push("");
    if (totals.discountAmount > 0) {
      lines.push(`Discount (${totals.discountPercent}%): -${formatCurrency(totals.discountAmount, input.brand.currency)}`);
    }
    if (totals.taxAmount > 0) {
      lines.push(`Tax (${totals.taxPercent}%): ${formatCurrency(totals.taxAmount, input.brand.currency)}`);
    }
    lines.push(`*Total Payable: ${formatCurrency(totals.grandTotal, input.brand.currency)}*`);
  }

  if (input.metrics && input.metrics.length > 0) {
    for (const metric of input.metrics) {
      lines.push(`• ${metric.label}: *${metric.value}*`);
    }
  }

  if (input.validDays && input.validDays > 0) {
    lines.push("");
    lines.push(`Valid for ${input.validDays} days.`);
  }
  if (input.brand.paymentNote) {
    lines.push(`Payment: ${input.brand.paymentNote}`);
  }
  if (input.brand.phone) {
    lines.push(`Contact: ${input.brand.phone}`);
  }

  return lines.join("\n");
}

export function buildWhatsAppDeepLink(whatsappNumber: string, message: string): string {
  const digits = sanitizePhoneDigits(whatsappNumber);
  const encoded = encodeURIComponent(message);
  return digits ? `https://wa.me/${digits}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
}

/**
 * Offline-verifiable Pro License Key format: QCPRO-XXXX-XXXX-CCCC
 * where CCCC is a deterministic 4-char checksum of the payload so users can unlock Pro
 * immediately after purchasing on Gumroad / direct B2B invoicing without requiring a live server.
 */
export function computeLicenseChecksum(payload: string): string {
  const clean = payload.toUpperCase().replace(/[^A-Z0-9]/g, "");
  let hash = 0x811c9dc5;
  const salt = "QUOTECRAFT-PRO-2026";
  const combined = `${clean}:${salt}`;
  for (let i = 0; i < combined.length; i++) {
    hash ^= combined.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash.toString(36).toUpperCase().padStart(4, "0").slice(-4);
}

export function generateProLicenseKey(seed?: string): string {
  const raw = (seed || `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`)
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .padEnd(8, "X")
    .slice(0, 8);
  const seg1 = raw.slice(0, 4);
  const seg2 = raw.slice(4, 8);
  const check = computeLicenseChecksum(`${seg1}${seg2}`);
  return `QCPRO-${seg1}-${seg2}-${check}`;
}

export function verifyProLicenseKey(key: string): boolean {
  const normalized = (key || "").trim().toUpperCase();
  const match = /^QCPRO-([A-Z0-9]{4})-([A-Z0-9]{4})-([A-Z0-9]{4})$/.exec(normalized);
  if (!match) return false;
  const expected = computeLicenseChecksum(`${match[1]}${match[2]}`);
  return expected === match[3];
}
