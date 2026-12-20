import type { CurrencyCode, QuoteMetricCard } from "@quote-core";

export type FieldType = "number" | "slider" | "select";

export interface CalculatorField {
  key: string;
  label: string;
  type: FieldType;
  defaultValue: number | string;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  options?: Array<{ label: string; value: string }>;
}

export interface CalculatorComputation {
  headlineLabel: string;
  headlineValue: string;
  metrics: QuoteMetricCard[];
  assumptions: string[];
}

export interface CalculatorPreset {
  id: "solar-quote" | "saas-roi" | "contractor-estimate";
  name: string;
  subtitle: string;
  defaultBrandName: string;
  defaultColor: string;
  defaultCurrency: CurrencyCode;
  ctaLabel: string;
  fields: CalculatorField[];
  compute: (values: Record<string, number | string>, currency: CurrencyCode) => CalculatorComputation;
}
