import type { BrandProfile, CatalogItem } from "@quote-core";

const DEFAULT_BRAND: BrandProfile = {
  companyName: "My Business Studio",
  tagline: "Fast, reliable products & services",
  primaryColor: "#4F46E5",
  currency: "USD",
  phone: "+1 555 010 2020",
  email: "sales@yourbusiness.com",
  paymentNote: "50% advance to confirm order",
};

const DEFAULT_CATALOG: CatalogItem[] = [
  {
    id: "cat-1",
    name: "Starter Package",
    description: "Standard turnkey delivery & setup",
    unitPrice: 250,
    category: "Services",
  },
  {
    id: "cat-2",
    name: "Priority Rush Delivery",
    description: "48-hour express completion",
    unitPrice: 75,
    category: "Add-ons",
  },
  {
    id: "cat-3",
    name: "Monthly Maintenance",
    description: "Ongoing updates & priority support",
    unitPrice: 49,
    category: "Retainer",
  },
];

async function configureSidePanelBehavior(): Promise<void> {
  try {
    await chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true });
  } catch (err) {
    console.error("QuoteCraft: Failed to configure side panel behavior", err);
  }
}

chrome.runtime.onInstalled.addListener(async () => {
  await configureSidePanelBehavior();
  try {
    const existing = await chrome.storage.local.get(["brandProfile", "catalogItems"]);
    const updates: Record<string, unknown> = {};
    if (!existing.brandProfile) {
      updates.brandProfile = DEFAULT_BRAND;
    }
    if (!Array.isArray(existing.catalogItems) || existing.catalogItems.length === 0) {
      updates.catalogItems = DEFAULT_CATALOG;
    }
    if (Object.keys(updates).length > 0) {
      await chrome.storage.local.set(updates);
    }
  } catch (err) {
    console.error("QuoteCraft: Failed to initialize defaults", err);
  }
});

chrome.runtime.onStartup.addListener(async () => {
  await configureSidePanelBehavior();
});

void configureSidePanelBehavior();
