export type CurrencyCode = "USD" | "PKR" | "AED" | "GBP" | "EUR" | "SAR";

export interface BrandProfile {
  companyName: string;
  tagline?: string;
  primaryColor: string;
  currency: CurrencyCode;
  phone?: string;
  email?: string;
  website?: string;
  paymentNote?: string;
  logoDataUrl?: string; // Optional base64 PNG/JPEG data URL
}

export interface CustomerInfo {
  name: string;
  phone?: string;
  email?: string;
  city?: string;
}

export interface QuoteLineItem {
  id: string;
  name: string;
  description?: string;
  quantity: number;
  unitPrice: number;
}

export interface QuoteMetricCard {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface QuoteTotals {
  subtotal: number;
  discountPercent: number;
  discountAmount: number;
  taxPercent: number;
  taxAmount: number;
  grandTotal: number;
}

export interface QuoteDocumentInput {
  documentType: "QUOTATION" | "INVOICE" | "ESTIMATE";
  quoteRef: string;
  issueDate: string;
  validDays?: number;
  brand: BrandProfile;
  customer: CustomerInfo;
  items?: QuoteLineItem[];
  metrics?: QuoteMetricCard[];
  discountPercent?: number;
  taxPercent?: number;
  notes?: string[];
  showWatermark?: boolean;
}

export interface CatalogItem {
  id: string;
  name: string;
  description?: string;
  unitPrice: number;
  category?: string;
}

export interface LicenseStatus {
  isPro: boolean;
  key?: string;
  email?: string;
}
