import {
  buildWhatsAppDeepLink,
  buildWhatsAppQuoteMessage,
  computeQuoteTotals,
  formatCurrency,
  formatIsoDate,
  generateBrandedQuotePdf,
  generateQuoteRef,
  sanitizeHexColor,
  verifyProLicenseKey,
  type BrandProfile,
  type CatalogItem,
  type CurrencyCode,
  type LicenseStatus,
  type QuoteDocumentInput,
  type QuoteLineItem,
} from "@quote-core";

const FREE_DAILY_LIMIT = 5;
const GUMROAD_PRODUCT_ID = "ViFyABSjnCzi-V0HBfE7xg==";
const DEMO_STORAGE_PREFIX = "quotecraft_demo_";

async function verifyGumroadLicenseKey(licenseKey: string): Promise<boolean> {
  try {
    const body = new URLSearchParams({
      product_id: GUMROAD_PRODUCT_ID,
      license_key: licenseKey,
      increment_uses_count: "true",
    });
    const res = await fetch("https://api.gumroad.com/v2/licenses/verify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
    });
    if (!res.ok) return false;
    const data = (await res.json()) as {
      success?: boolean;
      purchase?: { refunded?: boolean; chargebacked?: boolean };
    };
    return Boolean(data.success && !data.purchase?.refunded && !data.purchase?.chargebacked);
  } catch {
    return false;
  }
}

async function storageGet(keys: string[]): Promise<Record<string, any>> {
  if (typeof chrome !== "undefined" && chrome.storage?.local) {
    return await chrome.storage.local.get(keys);
  }
  const out: Record<string, any> = {};
  for (const k of keys) {
    try {
      const raw = window.localStorage.getItem(`${DEMO_STORAGE_PREFIX}${k}`);
      if (raw) out[k] = JSON.parse(raw);
    } catch {
      // ignore demo storage parse issues
    }
  }
  return out;
}

async function storageSet(items: Record<string, unknown>): Promise<void> {
  if (typeof chrome !== "undefined" && chrome.storage?.local) {
    await storageSet(items);
    return;
  }
  for (const [k, v] of Object.entries(items)) {
    try {
      window.localStorage.setItem(`${DEMO_STORAGE_PREFIX}${k}`, JSON.stringify(v));
    } catch {
      // ignore demo storage quota issues
    }
  }
}

interface DailyUsage {
  date: string;
  count: number;
}

let brandProfile: BrandProfile = {
  companyName: "My Business Studio",
  tagline: "Fast, reliable products & services",
  primaryColor: "#4F46E5",
  currency: "USD",
  phone: "",
  email: "",
  paymentNote: "",
};

let catalogItems: CatalogItem[] = [
  { id: "demo-1", name: "Turnkey Solar / Setup Package", description: "Complete installation & commissioning", unitPrice: 1450 },
  { id: "demo-2", name: "Priority Express Delivery", description: "48-hour rush turnaround", unitPrice: 250 },
  { id: "demo-3", name: "Annual Maintenance Plan", description: "Priority WhatsApp support & updates", unitPrice: 195 },
];
let licenseStatus: LicenseStatus = { isPro: false };
let dailyUsage: DailyUsage = { date: formatIsoDate(), count: 0 };
let lineItems: QuoteLineItem[] = [
  { id: crypto.randomUUID(), name: "Starter Package", quantity: 1, unitPrice: 250 },
];

function $(id: string): HTMLElement {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing DOM element #${id}`);
  return el;
}

let toastTimer: number | undefined;
function showToast(message: string): void {
  const toast = $("toast");
  toast.textContent = message;
  toast.hidden = false;
  if (toastTimer) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

function applyBrandTheme(): void {
  const safeColor = sanitizeHexColor(brandProfile.primaryColor);
  document.documentElement.style.setProperty("--brand", safeColor);
  $("headerCompanyPreview").textContent = brandProfile.companyName || "My Business Studio";

  const pill = $("tierPill");
  if (licenseStatus.isPro) {
    pill.textContent = "PRO";
    pill.classList.add("pro");
  } else {
    pill.textContent = "FREE";
    pill.classList.remove("pro");
  }
}

function renderQuotaStatus(): void {
  const note = $("quotaStatusText");
  if (licenseStatus.isPro) {
    note.textContent = "Pro active: Unlimited PDFs, custom logo & zero watermark.";
  } else {
    const today = formatIsoDate();
    const used = dailyUsage.date === today ? dailyUsage.count : 0;
    const remaining = Math.max(0, FREE_DAILY_LIMIT - used);
    note.textContent = `Free plan: ${remaining}/${FREE_DAILY_LIMIT} PDFs remaining today (100% offline).`;
  }
}

function renderQuickCatalogChips(): void {
  const container = $("quickCatalogChips");
  container.replaceChildren();
  if (catalogItems.length === 0) {
    const empty = document.createElement("span");
    empty.className = "helper-text";
    empty.textContent = "No catalog items yet. Add products in the Catalog tab.";
    container.appendChild(empty);
    return;
  }
  for (const item of catalogItems) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip-btn";
    btn.textContent = `+ ${item.name} (${formatCurrency(item.unitPrice, brandProfile.currency)})`;
    btn.addEventListener("click", () => {
      lineItems.push({
        id: crypto.randomUUID(),
        name: item.name,
        description: item.description,
        quantity: 1,
        unitPrice: item.unitPrice,
      });
      renderLineItems();
      renderTotals();
    });
    container.appendChild(btn);
  }
}

function renderLineItems(): void {
  const container = $("lineItemsContainer");
  container.replaceChildren();

  for (const item of lineItems) {
    const row = document.createElement("div");
    row.className = "line-item";

    const top = document.createElement("div");
    top.className = "line-item-top";

    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.value = item.name;
    nameInput.placeholder = "Item or service name";
    nameInput.setAttribute("aria-label", "Item name");
    nameInput.addEventListener("input", () => {
      item.name = nameInput.value;
    });

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "btn-remove";
    removeBtn.title = "Remove line";
    removeBtn.textContent = "×";
    removeBtn.addEventListener("click", () => {
      lineItems = lineItems.filter((li) => li.id !== item.id);
      if (lineItems.length === 0) {
        lineItems.push({ id: crypto.randomUUID(), name: "", quantity: 1, unitPrice: 0 });
      }
      renderLineItems();
      renderTotals();
    });

    top.append(nameInput, removeBtn);

    const nums = document.createElement("div");
    nums.className = "line-item-nums";

    const qtyInput = document.createElement("input");
    qtyInput.type = "number";
    qtyInput.min = "0";
    qtyInput.step = "1";
    qtyInput.value = String(item.quantity);
    qtyInput.setAttribute("aria-label", "Quantity");

    const priceInput = document.createElement("input");
    priceInput.type = "number";
    priceInput.min = "0";
    priceInput.step = "0.01";
    priceInput.value = String(item.unitPrice);
    priceInput.setAttribute("aria-label", "Unit price");

    const lineTotal = document.createElement("span");
    lineTotal.className = "line-total";
    lineTotal.textContent = formatCurrency(item.quantity * item.unitPrice, brandProfile.currency);

    const onNumericChange = () => {
      item.quantity = Math.max(0, parseFloat(qtyInput.value) || 0);
      item.unitPrice = Math.max(0, parseFloat(priceInput.value) || 0);
      lineTotal.textContent = formatCurrency(item.quantity * item.unitPrice, brandProfile.currency);
      renderTotals();
    };

    qtyInput.addEventListener("input", onNumericChange);
    priceInput.addEventListener("input", onNumericChange);

    nums.append(qtyInput, priceInput, lineTotal);
    row.append(top, nums);
    container.appendChild(row);
  }
}

function renderTotals(): void {
  const discountPct = parseFloat(($("discountPercent") as HTMLInputElement).value) || 0;
  const taxPct = parseFloat(($("taxPercent") as HTMLInputElement).value) || 0;
  const totals = computeQuoteTotals(lineItems, discountPct, taxPct);

  $("subtotalDisplay").textContent = formatCurrency(totals.subtotal, brandProfile.currency);

  const discountRow = $("discountRow");
  discountRow.hidden = totals.discountAmount <= 0;
  $("discountDisplay").textContent = `-${formatCurrency(totals.discountAmount, brandProfile.currency)}`;

  const taxRow = $("taxRow");
  taxRow.hidden = totals.taxAmount <= 0;
  $("taxDisplay").textContent = formatCurrency(totals.taxAmount, brandProfile.currency);

  $("grandTotalDisplay").textContent = formatCurrency(totals.grandTotal, brandProfile.currency);
}

function renderCatalogList(): void {
  const container = $("catalogListContainer");
  container.replaceChildren();

  if (catalogItems.length === 0) {
    const p = document.createElement("p");
    p.className = "helper-text";
    p.textContent = "Your saved items appear here for 1-click quoting.";
    container.appendChild(p);
    return;
  }

  for (const item of catalogItems) {
    const row = document.createElement("div");
    row.className = "catalog-row";

    const info = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = `${item.name} — ${formatCurrency(item.unitPrice, brandProfile.currency)}`;
    info.appendChild(title);
    if (item.description) {
      const desc = document.createElement("small");
      desc.textContent = item.description;
      info.appendChild(desc);
    }

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn-remove";
    delBtn.textContent = "×";
    delBtn.title = "Delete catalog item";
    delBtn.addEventListener("click", async () => {
      catalogItems = catalogItems.filter((c) => c.id !== item.id);
      await storageSet({ catalogItems });
      renderCatalogList();
      renderQuickCatalogChips();
      showToast("Catalog item deleted");
    });

    row.append(info, delBtn);
    container.appendChild(row);
  }
}

function populateBrandForm(): void {
  ($("brandName") as HTMLInputElement).value = brandProfile.companyName || "";
  ($("brandTagline") as HTMLInputElement).value = brandProfile.tagline || "";
  ($("brandCurrency") as HTMLSelectElement).value = brandProfile.currency || "USD";
  ($("brandColor") as HTMLInputElement).value = sanitizeHexColor(brandProfile.primaryColor);
  ($("brandPhone") as HTMLInputElement).value = brandProfile.phone || "";
  ($("brandEmail") as HTMLInputElement).value = brandProfile.email || "";
  ($("brandPayment") as HTMLInputElement).value = brandProfile.paymentNote || "";

  const previewRow = $("logoPreviewRow");
  const previewImg = $("logoPreviewImg") as HTMLImageElement;
  if (brandProfile.logoDataUrl) {
    previewImg.src = brandProfile.logoDataUrl;
    previewRow.hidden = false;
  } else {
    previewRow.hidden = true;
  }

  const keyInput = $("licenseKeyInput") as HTMLInputElement;
  const deactivateBtn = $("deactivateLicenseBtn");
  const statusDetail = $("proStatusDetail");
  if (licenseStatus.isPro) {
    keyInput.value = licenseStatus.key || "";
    deactivateBtn.hidden = false;
    statusDetail.textContent = "Pro License Active — Unlimited PDFs, custom logo header, zero watermark.";
  } else {
    deactivateBtn.hidden = true;
    statusDetail.textContent =
      "Free plan includes 5 branded PDFs/day. Activate a Pro license key for unlimited PDFs, custom logo header & zero watermark.";
  }
}

function buildQuoteDocumentInput(): QuoteDocumentInput {
  const docType = ($("docType") as HTMLSelectElement).value as QuoteDocumentInput["documentType"];
  const validDays = Math.max(0, parseInt(($("validDays") as HTMLInputElement).value, 10) || 0);
  const customerName = ($("customerName") as HTMLInputElement).value.trim() || "Valued Customer";
  const customerPhone = ($("customerPhone") as HTMLInputElement).value.trim();
  const discountPercent = parseFloat(($("discountPercent") as HTMLInputElement).value) || 0;
  const taxPercent = parseFloat(($("taxPercent") as HTMLInputElement).value) || 0;
  const extraNote = ($("quoteNote") as HTMLInputElement).value.trim();

  const validItems = lineItems.filter((li) => li.name.trim().length > 0 && (li.quantity > 0 || li.unitPrice > 0));

  return {
    documentType: docType,
    quoteRef: generateQuoteRef("QC"),
    issueDate: formatIsoDate(),
    validDays,
    brand: {
      ...brandProfile,
      logoDataUrl: licenseStatus.isPro ? brandProfile.logoDataUrl : undefined,
    },
    customer: {
      name: customerName,
      phone: customerPhone || undefined,
    },
    items: validItems,
    discountPercent,
    taxPercent,
    notes: extraNote ? [extraNote] : [],
    showWatermark: !licenseStatus.isPro,
  };
}

async function resizeImageToPngDataUrl(file: File, maxDimension = 220): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(maxDimension / bitmap.width, maxDimension / bitmap.height, 1);
  const w = Math.max(1, Math.round(bitmap.width * scale));
  const h = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas context unavailable");
  ctx.drawImage(bitmap, 0, 0, w, h);
  bitmap.close();
  return canvas.toDataURL("image/png");
}

function bindTabs(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>(".tab-btn");
  const panels = document.querySelectorAll<HTMLElement>(".tab-panel");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      panels.forEach((p) => {
        const match = p.id === `panel-${target}`;
        p.hidden = !match;
        p.classList.toggle("active", match);
      });
    });
  });
}

function bindEvents(): void {
  bindTabs();

  $("addCustomItemBtn").addEventListener("click", () => {
    lineItems.push({ id: crypto.randomUUID(), name: "", quantity: 1, unitPrice: 0 });
    renderLineItems();
    renderTotals();
  });

  $("discountPercent").addEventListener("input", renderTotals);
  $("taxPercent").addEventListener("input", renderTotals);

  $("downloadPdfBtn").addEventListener("click", async () => {
    const docInput = buildQuoteDocumentInput();
    if (!docInput.items || docInput.items.length === 0) {
      showToast("Add at least one named line item first.");
      return;
    }

    const today = formatIsoDate();
    if (dailyUsage.date !== today) {
      dailyUsage = { date: today, count: 0 };
    }
    if (!licenseStatus.isPro && dailyUsage.count >= FREE_DAILY_LIMIT) {
      showToast("Daily free limit (5 PDFs) reached. Activate Pro in Brand & Pro tab.");
      return;
    }

    try {
      const pdfBytes = await generateBrandedQuotePdf(docInput);
      const blob = new Blob([pdfBytes as unknown as BlobPart], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const safeName = docInput.customer.name.replace(/[^a-zA-Z0-9_-]+/g, "_").slice(0, 28);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `${docInput.quoteRef}_${safeName || "Quote"}.pdf`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 5000);

      dailyUsage = { date: today, count: dailyUsage.count + 1 };
      await storageSet({ dailyUsage });
      renderQuotaStatus();
      showToast(`Downloaded ${docInput.quoteRef}.pdf`);
    } catch (err) {
      console.error("QuoteCraft PDF error:", err);
      showToast("Failed to generate PDF. Check inputs and try again.");
    }
  });

  $("copyWhatsAppBtn").addEventListener("click", async () => {
    const docInput = buildQuoteDocumentInput();
    if (!docInput.items || docInput.items.length === 0) {
      showToast("Add at least one item first.");
      return;
    }
    const text = buildWhatsAppQuoteMessage(docInput);
    try {
      await navigator.clipboard.writeText(text);
      showToast("WhatsApp summary copied! Paste directly into chat.");
    } catch {
      showToast("Clipboard copy blocked by browser.");
    }
  });

  $("openWhatsAppBtn").addEventListener("click", () => {
    const docInput = buildQuoteDocumentInput();
    if (!docInput.items || docInput.items.length === 0) {
      showToast("Add at least one item first.");
      return;
    }
    const text = buildWhatsAppQuoteMessage(docInput);
    const link = buildWhatsAppDeepLink(docInput.customer.phone || "", text);
    window.open(link, "_blank", "noopener,noreferrer");
  });

  $("saveCatalogItemBtn").addEventListener("click", async () => {
    const nameInput = $("catName") as HTMLInputElement;
    const descInput = $("catDesc") as HTMLInputElement;
    const priceInput = $("catPrice") as HTMLInputElement;

    const name = nameInput.value.trim();
    const unitPrice = Math.max(0, parseFloat(priceInput.value) || 0);
    if (!name) {
      showToast("Enter a product or service name.");
      return;
    }

    catalogItems.push({
      id: crypto.randomUUID(),
      name,
      description: descInput.value.trim() || undefined,
      unitPrice,
    });
    await storageSet({ catalogItems });
    nameInput.value = "";
    descInput.value = "";
    priceInput.value = "";
    renderCatalogList();
    renderQuickCatalogChips();
    showToast("Saved to catalog!");
  });

  $("brandLogoInput").addEventListener("change", async (event) => {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    try {
      brandProfile.logoDataUrl = await resizeImageToPngDataUrl(file);
      populateBrandForm();
      showToast("Logo ready — click Save Brand Profile.");
    } catch {
      showToast("Could not read image file.");
    }
  });

  $("removeLogoBtn").addEventListener("click", async () => {
    brandProfile.logoDataUrl = undefined;
    await storageSet({ brandProfile });
    populateBrandForm();
    showToast("Logo removed.");
  });

  $("saveBrandBtn").addEventListener("click", async () => {
    brandProfile = {
      ...brandProfile,
      companyName: ($("brandName") as HTMLInputElement).value.trim() || "My Business Studio",
      tagline: ($("brandTagline") as HTMLInputElement).value.trim() || undefined,
      currency: ($("brandCurrency") as HTMLSelectElement).value as CurrencyCode,
      primaryColor: sanitizeHexColor(($("brandColor") as HTMLInputElement).value),
      phone: ($("brandPhone") as HTMLInputElement).value.trim() || undefined,
      email: ($("brandEmail") as HTMLInputElement).value.trim() || undefined,
      paymentNote: ($("brandPayment") as HTMLInputElement).value.trim() || undefined,
    };
    await storageSet({ brandProfile });
    applyBrandTheme();
    renderQuickCatalogChips();
    renderLineItems();
    renderTotals();
    renderCatalogList();
    showToast("Brand profile saved locally.");
  });

  $("activateLicenseBtn").addEventListener("click", async () => {
    const rawKey = ($("licenseKeyInput") as HTMLInputElement).value.trim();
    if (!rawKey) {
      showToast("Paste your Gumroad or QCPRO license key first.");
      return;
    }

    const activateBtn = $("activateLicenseBtn") as HTMLButtonElement;
    activateBtn.disabled = true;
    activateBtn.textContent = "Verifying...";

    try {
      let valid = verifyProLicenseKey(rawKey.toUpperCase());
      if (!valid) {
        valid = await verifyGumroadLicenseKey(rawKey);
      }
      if (!valid) {
        showToast("Invalid license key. Check your key and try again.");
        return;
      }
      licenseStatus = { isPro: true, key: rawKey };
      await storageSet({ licenseStatus });
      applyBrandTheme();
      renderQuotaStatus();
      populateBrandForm();
      showToast("QuoteCraft Pro unlocked! Watermark removed.");
    } finally {
      activateBtn.disabled = false;
      activateBtn.textContent = "Activate Pro";
    }
  });

  $("deactivateLicenseBtn").addEventListener("click", async () => {
    licenseStatus = { isPro: false };
    await storageSet({ licenseStatus });
    ($("licenseKeyInput") as HTMLInputElement).value = "";
    applyBrandTheme();
    renderQuotaStatus();
    populateBrandForm();
    showToast("Pro license deactivated.");
  });
}

async function init(): Promise<void> {
  try {
    const stored = await storageGet([
      "brandProfile",
      "catalogItems",
      "licenseStatus",
      "dailyUsage",
    ]);
    if (stored.brandProfile) brandProfile = { ...brandProfile, ...stored.brandProfile };
    if (Array.isArray(stored.catalogItems) && stored.catalogItems.length > 0) catalogItems = stored.catalogItems;
    if (stored.licenseStatus) licenseStatus = stored.licenseStatus;
    if (stored.dailyUsage) dailyUsage = stored.dailyUsage;
  } catch (err) {
    console.error("QuoteCraft: Failed to load storage", err);
  }

  applyBrandTheme();
  populateBrandForm();
  renderQuickCatalogChips();
  renderLineItems();
  renderTotals();
  renderCatalogList();
  renderQuotaStatus();
  bindEvents();
}

void init();
