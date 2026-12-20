import {
  buildWhatsAppDeepLink,
  buildWhatsAppQuoteMessage,
  formatIsoDate,
  generateBrandedQuotePdf,
  generateQuoteRef,
  sanitizeHexColor,
  type CurrencyCode,
  type QuoteDocumentInput,
} from "@quote-core";
import { CALCULATOR_PRESETS } from "./presets";
import type { CalculatorPreset } from "./types";

export interface WidgetRuntimeConfig {
  preset?: CalculatorPreset["id"];
  companyName?: string;
  tagline?: string;
  primaryColor?: string;
  currency?: CurrencyCode;
  whatsappNumber?: string;
  email?: string;
  webhookUrl?: string;
}

const SHADOW_STYLES = `
:host {
  display: block;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;
  color: #0f172a;
}
* { box-sizing: border-box; }
.qc-shell {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.06);
  max-width: 820px;
  margin: 0 auto;
}
.qc-head {
  background: var(--qc-brand, #0f766e);
  color: #ffffff;
  padding: 20px 22px;
}
.qc-head-kicker {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  opacity: 0.85;
  margin: 0 0 4px;
}
.qc-head h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 800;
}
.qc-head p {
  margin: 5px 0 0;
  font-size: 13px;
  opacity: 0.92;
}
.qc-body {
  padding: 20px 22px;
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}
@media (min-width: 720px) {
  .qc-body { grid-template-columns: 1.05fr 0.95fr; }
}
.qc-fields {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.qc-field label {
  display: flex;
  justify-content: space-between;
  font-size: 12.5px;
  font-weight: 600;
  color: #334155;
  margin-bottom: 5px;
}
.qc-field-val {
  color: var(--qc-brand, #0f766e);
  font-weight: 700;
}
.qc-field input[type="number"],
.qc-field input[type="text"],
.qc-field input[type="tel"],
.qc-field input[type="email"],
.qc-field select {
  width: 100%;
  height: 38px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  padding: 0 10px;
  font-size: 13.5px;
  background: #fff;
  color: #0f172a;
}
.qc-field input[type="range"] {
  width: 100%;
  accent-color: var(--qc-brand, #0f766e);
}
.qc-results {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.qc-headline {
  background: var(--qc-brand, #0f766e);
  color: #ffffff;
  border-radius: 10px;
  padding: 14px 16px;
}
.qc-headline span {
  display: block;
  font-size: 11.5px;
  opacity: 0.9;
}
.qc-headline strong {
  display: block;
  font-size: 24px;
  font-weight: 800;
  margin-top: 2px;
}
.qc-metrics {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
.qc-metric {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 9px 10px;
}
.qc-metric span {
  display: block;
  font-size: 11px;
  color: #64748b;
}
.qc-metric strong {
  display: block;
  font-size: 13.5px;
  margin-top: 2px;
  color: #0f172a;
}
.qc-lead-box {
  border-top: 1px dashed #cbd5e1;
  padding-top: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.qc-lead-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
.qc-btn-primary {
  width: 100%;
  height: 42px;
  border: none;
  border-radius: 9px;
  background: var(--qc-brand, #0f766e);
  color: #fff;
  font-size: 13.5px;
  font-weight: 700;
  cursor: pointer;
}
.qc-btn-primary:hover { filter: brightness(0.94); }
.qc-btn-secondary {
  width: 100%;
  height: 36px;
  border: 1px solid #cbd5e1;
  border-radius: 9px;
  background: #ffffff;
  color: #0f172a;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}
.qc-status {
  font-size: 12px;
  color: #059669;
  font-weight: 600;
  margin: 0;
  min-height: 16px;
}
`;

export function mountCalculatorWidget(host: HTMLElement, rawConfig: WidgetRuntimeConfig = {}): void {
  const presetId = (rawConfig.preset || host.dataset.quickquoteCalc || "solar-quote") as CalculatorPreset["id"];
  const preset = CALCULATOR_PRESETS[presetId] || CALCULATOR_PRESETS["solar-quote"];

  const companyName = rawConfig.companyName || host.dataset.company || preset.defaultBrandName;
  const tagline = rawConfig.tagline || host.dataset.tagline || preset.subtitle;
  const primaryColor = sanitizeHexColor(rawConfig.primaryColor || host.dataset.color || preset.defaultColor);
  const currency = (rawConfig.currency || host.dataset.currency || preset.defaultCurrency) as CurrencyCode;
  const whatsappNumber = rawConfig.whatsappNumber || host.dataset.whatsapp || "";
  const contactEmail = rawConfig.email || host.dataset.email || "";
  const webhookUrl = rawConfig.webhookUrl || host.dataset.webhook || "";

  const shadow = host.shadowRoot || host.attachShadow({ mode: "open" });
  shadow.replaceChildren();

  const styleEl = document.createElement("style");
  styleEl.textContent = SHADOW_STYLES;
  shadow.appendChild(styleEl);

  const shell = document.createElement("div");
  shell.className = "qc-shell";
  shell.style.setProperty("--qc-brand", primaryColor);

  const values: Record<string, number | string> = {};
  for (const field of preset.fields) {
    values[field.key] = field.defaultValue;
  }

  // Header
  const head = document.createElement("div");
  head.className = "qc-head";
  const kicker = document.createElement("p");
  kicker.className = "qc-head-kicker";
  kicker.textContent = companyName;
  const titleEl = document.createElement("h2");
  titleEl.textContent = preset.name;
  const subEl = document.createElement("p");
  subEl.textContent = tagline;
  head.append(kicker, titleEl, subEl);

  const body = document.createElement("div");
  body.className = "qc-body";

  const fieldsCol = document.createElement("div");
  fieldsCol.className = "qc-fields";

  const resultsCol = document.createElement("div");
  resultsCol.className = "qc-results";

  const headlineBox = document.createElement("div");
  headlineBox.className = "qc-headline";
  const headlineLabelEl = document.createElement("span");
  const headlineValEl = document.createElement("strong");
  headlineBox.append(headlineLabelEl, headlineValEl);

  const metricsGrid = document.createElement("div");
  metricsGrid.className = "qc-metrics";

  const updateResults = () => {
    const computed = preset.compute(values, currency);
    headlineLabelEl.textContent = computed.headlineLabel;
    headlineValEl.textContent = computed.headlineValue;
    metricsGrid.replaceChildren();
    for (const m of computed.metrics) {
      const card = document.createElement("div");
      card.className = "qc-metric";
      const lbl = document.createElement("span");
      lbl.textContent = m.label;
      const val = document.createElement("strong");
      val.textContent = m.value;
      card.append(lbl, val);
      metricsGrid.appendChild(card);
    }
  };

  // Render interactive fields
  for (const field of preset.fields) {
    const wrap = document.createElement("div");
    wrap.className = "qc-field";

    const label = document.createElement("label");
    const labelText = document.createElement("span");
    labelText.textContent = field.label;
    label.appendChild(labelText);

    let liveValSpan: HTMLSpanElement | null = null;
    if (field.type === "slider") {
      liveValSpan = document.createElement("span");
      liveValSpan.className = "qc-field-val";
      liveValSpan.textContent = `${field.defaultValue}${field.unit ? ` ${field.unit}` : ""}`;
      label.appendChild(liveValSpan);
    }
    wrap.appendChild(label);

    if (field.type === "select" && field.options) {
      const select = document.createElement("select");
      for (const opt of field.options) {
        const o = document.createElement("option");
        o.value = opt.value;
        o.textContent = opt.label;
        if (opt.value === String(field.defaultValue)) o.selected = true;
        select.appendChild(o);
      }
      select.addEventListener("change", () => {
        values[field.key] = select.value;
        updateResults();
      });
      wrap.appendChild(select);
    } else {
      const input = document.createElement("input");
      input.type = field.type === "slider" ? "range" : "number";
      input.value = String(field.defaultValue);
      if (field.min !== undefined) input.min = String(field.min);
      if (field.max !== undefined) input.max = String(field.max);
      if (field.step !== undefined) input.step = String(field.step);
      input.addEventListener("input", () => {
        const num = parseFloat(input.value);
        values[field.key] = Number.isFinite(num) ? num : 0;
        if (liveValSpan) {
          liveValSpan.textContent = `${values[field.key]}${field.unit ? ` ${field.unit}` : ""}`;
        }
        updateResults();
      });
      wrap.appendChild(input);
    }

    fieldsCol.appendChild(wrap);
  }

  // Lead Capture + PDF & WhatsApp Actions
  const leadBox = document.createElement("div");
  leadBox.className = "qc-lead-box";

  const leadRow = document.createElement("div");
  leadRow.className = "qc-lead-row";

  const nameWrap = document.createElement("div");
  nameWrap.className = "qc-field";
  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.placeholder = "Your Name";
  nameWrap.appendChild(nameInput);

  const phoneWrap = document.createElement("div");
  phoneWrap.className = "qc-field";
  const phoneInput = document.createElement("input");
  phoneInput.type = "tel";
  phoneInput.placeholder = "Phone / WhatsApp";
  phoneWrap.appendChild(phoneInput);

  leadRow.append(nameWrap, phoneWrap);

  const pdfBtn = document.createElement("button");
  pdfBtn.type = "button";
  pdfBtn.className = "qc-btn-primary";
  pdfBtn.textContent = preset.ctaLabel;

  const waBtn = document.createElement("button");
  waBtn.type = "button";
  waBtn.className = "qc-btn-secondary";
  waBtn.textContent = "Send Estimate on WhatsApp";

  const statusEl = document.createElement("p");
  statusEl.className = "qc-status";

  const buildDoc = (): QuoteDocumentInput => {
    const computed = preset.compute(values, currency);
    return {
      documentType: "ESTIMATE",
      quoteRef: generateQuoteRef("EST"),
      issueDate: formatIsoDate(),
      validDays: 7,
      brand: {
        companyName,
        tagline,
        primaryColor,
        currency,
        phone: whatsappNumber || undefined,
        email: contactEmail || undefined,
      },
      customer: {
        name: nameInput.value.trim() || "Website Visitor",
        phone: phoneInput.value.trim() || undefined,
      },
      metrics: computed.metrics,
      notes: computed.assumptions,
      showWatermark: false,
    };
  };

  const fireWebhook = (doc: QuoteDocumentInput) => {
    if (!webhookUrl || !/^https:\/\//i.test(webhookUrl)) return;
    try {
      void fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          preset: preset.id,
          quoteRef: doc.quoteRef,
          customer: doc.customer,
          inputs: values,
          metrics: doc.metrics,
        }),
      });
    } catch {
      // Never block quote download if webhook fails
    }
  };

  pdfBtn.addEventListener("click", async () => {
    const doc = buildDoc();
    fireWebhook(doc);
    const bytes = await generateBrandedQuotePdf(doc);
    const blob = new Blob([bytes as unknown as BlobPart], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${doc.quoteRef}_${preset.id}.pdf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 5000);
    statusEl.textContent = `Downloaded ${doc.quoteRef}.pdf`;
  });

  waBtn.addEventListener("click", () => {
    const doc = buildDoc();
    fireWebhook(doc);
    const msg = buildWhatsAppQuoteMessage(doc);
    const url = buildWhatsAppDeepLink(whatsappNumber || phoneInput.value, msg);
    window.open(url, "_blank", "noopener,noreferrer");
    statusEl.textContent = "Opened WhatsApp with your calculated estimate.";
  });

  leadBox.append(leadRow, pdfBtn, waBtn, statusEl);
  resultsCol.append(headlineBox, metricsGrid, leadBox);
  body.append(fieldsCol, resultsCol);
  shell.append(head, body);
  shadow.appendChild(shell);

  updateResults();
}

function autoMountAll(): void {
  const nodes = document.querySelectorAll<HTMLElement>("[data-quickquote-calc]");
  const globalCfg = (window as unknown as { QuoteCraftWPConfig?: WidgetRuntimeConfig }).QuoteCraftWPConfig || {};
  nodes.forEach((node) => mountCalculatorWidget(node, globalCfg));
}

if (typeof window !== "undefined") {
  (window as unknown as { QuoteCraftWidget?: unknown }).QuoteCraftWidget = {
    mount: mountCalculatorWidget,
    autoMountAll,
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", autoMountAll);
  } else {
    autoMountAll();
  }
}
