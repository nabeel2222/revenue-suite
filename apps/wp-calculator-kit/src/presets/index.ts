import { formatCurrency, type CurrencyCode } from "@quote-core";
import type { CalculatorPreset } from "../types";

export const SOLAR_QUOTE_PRESET: CalculatorPreset = {
  id: "solar-quote",
  name: "Solar Savings & Payback Quote Calculator",
  subtitle: "Size your solar system, estimate turnkey cost, and download an instant PDF proposal.",
  defaultBrandName: "SunPeak Solar EPC",
  defaultColor: "#0F766E",
  defaultCurrency: "USD",
  ctaLabel: "Download Branded Solar Proposal (PDF)",
  fields: [
    {
      key: "monthlyUnits",
      label: "Monthly Electricity Usage (kWh / Units)",
      type: "slider",
      defaultValue: 750,
      min: 150,
      max: 3500,
      step: 50,
      unit: "kWh",
    },
    {
      key: "panelWatts",
      label: "Solar Panel Rating",
      type: "select",
      defaultValue: "585",
      options: [
        { label: "420W Residential Monocrystalline", value: "420" },
        { label: "550W PERC High-Output", value: "550" },
        { label: "585W N-Type Bifacial", value: "585" },
        { label: "610W TOPCon Commercial", value: "610" },
      ],
    },
    {
      key: "tariffPerUnit",
      label: "Electricity Rate per kWh",
      type: "number",
      defaultValue: 0.18,
      min: 0.05,
      max: 200,
      step: 0.01,
    },
    {
      key: "costPerKw",
      label: "Turnkey System Cost per kW",
      type: "number",
      defaultValue: 2200,
      min: 100,
      max: 500000,
      step: 50,
    },
    {
      key: "sunHours",
      label: "Peak Sun Hours / Day",
      type: "slider",
      defaultValue: 5,
      min: 3,
      max: 7,
      step: 0.2,
      unit: "hrs",
    },
  ],
  compute(values, currency: CurrencyCode) {
    const monthlyUnits = Math.max(0, Number(values.monthlyUnits) || 0);
    const panelWatts = Math.max(100, Number(values.panelWatts) || 585);
    const tariff = Math.max(0, Number(values.tariffPerUnit) || 0);
    const costPerKw = Math.max(0, Number(values.costPerKw) || 0);
    const sunHours = Math.max(2, Number(values.sunHours) || 5);

    // Performance ratio 0.80 accounts for inverter & thermal losses
    const requiredKw = Math.max(1, Math.ceil((monthlyUnits / (30 * sunHours * 0.8)) * 2) / 2);
    const panelCount = Math.ceil((requiredKw * 1000) / panelWatts);
    const actualKw = Math.round(((panelCount * panelWatts) / 1000) * 10) / 10;
    const turnkeyCost = actualKw * costPerKw;
    const annualGeneration = Math.round(actualKw * sunHours * 365 * 0.8);
    const annualSavings = annualGeneration * tariff;
    const paybackYears = annualSavings > 0 ? Math.round((turnkeyCost / annualSavings) * 10) / 10 : 0;

    return {
      headlineLabel: "Estimated Turnkey Solar Investment",
      headlineValue: formatCurrency(turnkeyCost, currency),
      metrics: [
        { label: "Recommended System Size", value: `${actualKw} kW`, highlight: true },
        { label: "Estimated Turnkey Cost", value: formatCurrency(turnkeyCost, currency), highlight: true },
        { label: "Solar Panels Required", value: `${panelCount} × ${panelWatts}W` },
        { label: "Est. Annual Savings", value: `${formatCurrency(annualSavings, currency)} / yr` },
        { label: "Annual Generation", value: `${annualGeneration.toLocaleString("en-US")} kWh` },
        { label: "Estimated Payback", value: paybackYears > 0 ? `${paybackYears} Years` : "N/A" },
      ],
      assumptions: [
        `Calculated at ${sunHours} peak sun hours/day and 80% system performance ratio.`,
        `Electricity tariff assumed at ${formatCurrency(tariff, currency)}/kWh; final quote subject to roof survey.`,
      ],
    };
  },
};

export const SAAS_ROI_PRESET: CalculatorPreset = {
  id: "saas-roi",
  name: "B2B Automation & SaaS ROI Calculator",
  subtitle: "Estimate annual labor savings, payback period, and custom package investment.",
  defaultBrandName: "FlowScale Automation",
  defaultColor: "#4F46E5",
  defaultCurrency: "USD",
  ctaLabel: "Download ROI Business Case (PDF)",
  fields: [
    {
      key: "teamSize",
      label: "Team Members Using Workflow",
      type: "slider",
      defaultValue: 8,
      min: 1,
      max: 100,
      step: 1,
      unit: "seats",
    },
    {
      key: "hoursSavedPerWeek",
      label: "Manual Hours Saved / Person / Week",
      type: "slider",
      defaultValue: 4,
      min: 1,
      max: 20,
      step: 0.5,
      unit: "hrs",
    },
    {
      key: "hourlyRate",
      label: "Blended Hourly Labor Cost",
      type: "number",
      defaultValue: 35,
      min: 5,
      max: 500,
      step: 5,
    },
    {
      key: "packageTier",
      label: "Implementation Tier",
      type: "select",
      defaultValue: "growth",
      options: [
        { label: "Starter Setup ($1,500 + $199/mo)", value: "starter" },
        { label: "Growth Automation ($3,500 + $499/mo)", value: "growth" },
        { label: "Enterprise Custom ($7,500 + $999/mo)", value: "enterprise" },
      ],
    },
  ],
  compute(values, currency: CurrencyCode) {
    const seats = Math.max(1, Number(values.teamSize) || 1);
    const hrsPerWeek = Math.max(0.5, Number(values.hoursSavedPerWeek) || 1);
    const hourlyRate = Math.max(0, Number(values.hourlyRate) || 0);
    const tier = String(values.packageTier || "growth");

    const tierPricing: Record<string, { setup: number; monthly: number; label: string }> = {
      starter: { setup: 1500, monthly: 199, label: "Starter Setup" },
      growth: { setup: 3500, monthly: 499, label: "Growth Automation" },
      enterprise: { setup: 7500, monthly: 999, label: "Enterprise Custom" },
    };
    const chosen = tierPricing[tier] || tierPricing.growth;

    const annualHoursSaved = Math.round(seats * hrsPerWeek * 48);
    const annualGrossSavings = annualHoursSaved * hourlyRate;
    const yearOneInvestment = chosen.setup + chosen.monthly * 12;
    const netYearOneValue = annualGrossSavings - yearOneInvestment;
    const roiPercent = yearOneInvestment > 0 ? Math.round((netYearOneValue / yearOneInvestment) * 100) : 0;
    const monthlySavings = annualGrossSavings / 12;
    const paybackMonths = monthlySavings > chosen.monthly
      ? Math.round((chosen.setup / (monthlySavings - chosen.monthly)) * 10) / 10
      : 0;

    return {
      headlineLabel: "Projected Net Year-1 Value",
      headlineValue: formatCurrency(netYearOneValue, currency),
      metrics: [
        { label: "Annual Labor Savings", value: formatCurrency(annualGrossSavings, currency), highlight: true },
        { label: "Net Year-1 ROI", value: `${roiPercent}%`, highlight: true },
        { label: "Hours Reclaimed / Year", value: `${annualHoursSaved.toLocaleString("en-US")} hrs` },
        { label: "Year-1 Total Investment", value: formatCurrency(yearOneInvestment, currency) },
        { label: "Selected Tier", value: chosen.label },
        { label: "Estimated Payback", value: paybackMonths > 0 ? `${paybackMonths} Months` : "12+ Months" },
      ],
      assumptions: [
        `Based on 48 working weeks/year across ${seats} team members saving ${hrsPerWeek} hrs/week.`,
        `Includes one-time implementation (${formatCurrency(chosen.setup, currency)}) + 12 months managed support.`,
      ],
    };
  },
};

export const CONTRACTOR_ESTIMATE_PRESET: CalculatorPreset = {
  id: "contractor-estimate",
  name: "Home Renovation & Contractor Instant Quote",
  subtitle: "Get an itemized project estimate and downloadable PDF scope in 30 seconds.",
  defaultBrandName: "PrimeCraft Renovations",
  defaultColor: "#1D4ED8",
  defaultCurrency: "USD",
  ctaLabel: "Download Instant Estimate (PDF)",
  fields: [
    {
      key: "areaSqFt",
      label: "Project Area (Square Feet)",
      type: "slider",
      defaultValue: 650,
      min: 100,
      max: 5000,
      step: 50,
      unit: "sq ft",
    },
    {
      key: "finishGrade",
      label: "Material & Finish Grade",
      type: "select",
      defaultValue: "standard",
      options: [
        { label: "Essential Refresh ($18 / sq ft)", value: "essential" },
        { label: "Standard Designer ($32 / sq ft)", value: "standard" },
        { label: "Luxury Custom ($55 / sq ft)", value: "luxury" },
      ],
    },
    {
      key: "addRemoval",
      label: "Site Demolition & Haul-Away",
      type: "select",
      defaultValue: "yes",
      options: [
        { label: "Include Full Demolition (+$950)", value: "yes" },
        { label: "Site Already Cleared ($0)", value: "no" },
      ],
    },
    {
      key: "timeline",
      label: "Preferred Schedule",
      type: "select",
      defaultValue: "normal",
      options: [
        { label: "Standard Queue (No Rush Fee)", value: "normal" },
        { label: "Priority Start within 7 Days (+10%)", value: "rush" },
      ],
    },
  ],
  compute(values, currency: CurrencyCode) {
    const area = Math.max(50, Number(values.areaSqFt) || 500);
    const grade = String(values.finishGrade || "standard");
    const hasDemo = String(values.addRemoval || "yes") === "yes";
    const isRush = String(values.timeline || "normal") === "rush";

    const rateMap: Record<string, { rate: number; label: string }> = {
      essential: { rate: 18, label: "Essential Refresh" },
      standard: { rate: 32, label: "Standard Designer" },
      luxury: { rate: 55, label: "Luxury Custom" },
    };
    const chosen = rateMap[grade] || rateMap.standard;

    const baseCost = area * chosen.rate;
    const demoCost = hasDemo ? 950 : 0;
    const rushFee = isRush ? Math.round((baseCost + demoCost) * 0.1) : 0;
    const total = baseCost + demoCost + rushFee;
    const estDays = Math.max(3, Math.ceil(area / 140));

    return {
      headlineLabel: "Estimated Turnkey Project Quote",
      headlineValue: formatCurrency(total, currency),
      metrics: [
        { label: "Estimated Total", value: formatCurrency(total, currency), highlight: true },
        { label: "Estimated Timeline", value: `${estDays}–${estDays + 3} Working Days`, highlight: true },
        { label: "Project Area", value: `${area.toLocaleString("en-US")} sq ft` },
        { label: "Finish Grade", value: `${chosen.label} (${formatCurrency(chosen.rate, currency)}/sq ft)` },
        { label: "Demolition & Haul-Away", value: formatCurrency(demoCost, currency) },
        { label: "Priority Scheduling", value: isRush ? formatCurrency(rushFee, currency) : "Standard ($0)" },
      ],
      assumptions: [
        "Includes labor, standard materials, and site cleanup.",
        "Final fixed-price contract confirmed after on-site measurements.",
      ],
    };
  },
};

export const CALCULATOR_PRESETS: Record<CalculatorPreset["id"], CalculatorPreset> = {
  "solar-quote": SOLAR_QUOTE_PRESET,
  "saas-roi": SAAS_ROI_PRESET,
  "contractor-estimate": CONTRACTOR_ESTIMATE_PRESET,
};
