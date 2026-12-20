import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import { computeQuoteTotals, formatCurrency, hexToRgbNormalized } from "./math";
import type { QuoteDocumentInput } from "./types";

/**
 * Strip characters unsupported by StandardFonts (WinAnsi encoding) so pdf-lib never throws
 * on emojis or non-Latin glyphs entered by a user.
 */
function toWinAnsiSafe(text: string): string {
  return (text || "")
    .replace(/[•·]/g, "-")
    .replace(/[—–]/g, "-")
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/×/g, "x")
    .replace(/€/g, "EUR ")
    .replace(/£/g, "GBP ")
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, "");
}

function wrapText(text: string, font: PDFFont, fontSize: number, maxWidth: number): string[] {
  const safe = toWinAnsiSafe(text);
  const words = safe.split(/\s+/).filter(Boolean);
  if (words.length === 0) return [""];
  const lines: string[] = [];
  let current = words[0];

  for (let i = 1; i < words.length; i++) {
    const candidate = `${current} ${words[i]}`;
    if (font.widthOfTextAtSize(candidate, fontSize) <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      current = words[i];
    }
  }
  lines.push(current);
  return lines;
}

function parseDataUrlBytes(dataUrl: string): { mime: "image/png" | "image/jpeg"; bytes: Uint8Array } | null {
  const match = /^data:(image\/png|image\/jpe?g);base64,([A-Za-z0-9+/=]+)$/.exec((dataUrl || "").trim());
  if (!match) return null;
  const mime = match[1] === "image/png" ? "image/png" : "image/jpeg";
  const binaryStr =
    typeof atob === "function"
      ? atob(match[2])
      : Buffer.from(match[2], "base64").toString("binary");
  const bytes = new Uint8Array(binaryStr.length);
  for (let i = 0; i < binaryStr.length; i++) {
    bytes[i] = binaryStr.charCodeAt(i);
  }
  return { mime, bytes };
}

function drawRightAlignedText(
  page: PDFPage,
  text: string,
  rightX: number,
  y: number,
  font: PDFFont,
  size: number,
  color = rgb(0.1, 0.13, 0.19)
): void {
  const safe = toWinAnsiSafe(text);
  const w = font.widthOfTextAtSize(safe, size);
  page.drawText(safe, { x: rightX - w, y, size, font, color });
}

/**
 * Generate a clean, print-ready A4 Branded PDF Quotation / Invoice / Estimate 100% client-side.
 */
export async function generateBrandedQuotePdf(input: QuoteDocumentInput): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle(`${input.brand.companyName || "Business"} ${input.documentType} ${input.quoteRef}`);
  pdfDoc.setCreator("QuoteCraft PDF Engine");

  const page = pdfDoc.addPage([595.28, 841.89]); // A4 portrait
  const { width, height } = page.getSize();
  const margin = 44;
  const contentWidth = width - margin * 2;

  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const brandRgb = hexToRgbNormalized(input.brand.primaryColor);
  const primary = rgb(brandRgb.r, brandRgb.g, brandRgb.b);
  const darkText = rgb(0.09, 0.12, 0.18);
  const mutedText = rgb(0.38, 0.44, 0.52);
  const borderLight = rgb(0.88, 0.9, 0.94);
  const surfaceBg = rgb(0.97, 0.98, 0.99);

  // 1. Top Header Banner
  const bannerHeight = 96;
  page.drawRectangle({
    x: 0,
    y: height - bannerHeight,
    width,
    height: bannerHeight,
    color: primary,
  });

  let headerTextX = margin;
  if (input.brand.logoDataUrl) {
    try {
      const parsed = parseDataUrlBytes(input.brand.logoDataUrl);
      if (parsed) {
        const img =
          parsed.mime === "image/png"
            ? await pdfDoc.embedPng(parsed.bytes)
            : await pdfDoc.embedJpg(parsed.bytes);
        const maxLogoH = 48;
        const maxLogoW = 90;
        const scale = Math.min(maxLogoW / img.width, maxLogoH / img.height, 1);
        const drawW = img.width * scale;
        const drawH = img.height * scale;
        page.drawRectangle({
          x: margin - 4,
          y: height - bannerHeight / 2 - drawH / 2 - 4,
          width: drawW + 8,
          height: drawH + 8,
          color: rgb(1, 1, 1),
        });
        page.drawImage(img, {
          x: margin,
          y: height - bannerHeight / 2 - drawH / 2,
          width: drawW,
          height: drawH,
        });
        headerTextX = margin + drawW + 18;
      }
    } catch {
      // Ignore invalid logo data URL and render text-only header cleanly
    }
  }

  page.drawText(toWinAnsiSafe(input.brand.companyName || "Your Company Name"), {
    x: headerTextX,
    y: height - 42,
    size: 19,
    font: fontBold,
    color: rgb(1, 1, 1),
  });

  if (input.brand.tagline) {
    page.drawText(toWinAnsiSafe(input.brand.tagline).slice(0, 68), {
      x: headerTextX,
      y: height - 60,
      size: 9.5,
      font: fontRegular,
      color: rgb(0.92, 0.95, 1),
    });
  }

  const contactBits = [input.brand.phone, input.brand.email, input.brand.website].filter(Boolean).join("  |  ");
  if (contactBits) {
    page.drawText(toWinAnsiSafe(contactBits).slice(0, 78), {
      x: headerTextX,
      y: height - 78,
      size: 8.5,
      font: fontRegular,
      color: rgb(0.9, 0.93, 0.99),
    });
  }

  // Document type & Ref on top-right
  drawRightAlignedText(page, input.documentType, width - margin, height - 40, fontBold, 16, rgb(1, 1, 1));
  drawRightAlignedText(page, `Ref: ${input.quoteRef}`, width - margin, height - 58, fontRegular, 9.5, rgb(0.94, 0.96, 1));
  drawRightAlignedText(page, `Date: ${input.issueDate}`, width - margin, height - 74, fontRegular, 9, rgb(0.9, 0.93, 0.99));

  // 2. Customer / Prepared For Card
  let cursorY = height - bannerHeight - 26;
  const infoCardH = 62;
  page.drawRectangle({
    x: margin,
    y: cursorY - infoCardH,
    width: contentWidth,
    height: infoCardH,
    color: surfaceBg,
    borderColor: borderLight,
    borderWidth: 1,
  });

  page.drawText("PREPARED FOR", {
    x: margin + 14,
    y: cursorY - 18,
    size: 8,
    font: fontBold,
    color: primary,
  });

  page.drawText(toWinAnsiSafe(input.customer.name || "Valued Client"), {
    x: margin + 14,
    y: cursorY - 35,
    size: 12.5,
    font: fontBold,
    color: darkText,
  });

  const customerMeta = [input.customer.phone, input.customer.email, input.customer.city].filter(Boolean).join("   |   ");
  if (customerMeta) {
    page.drawText(toWinAnsiSafe(customerMeta), {
      x: margin + 14,
      y: cursorY - 50,
      size: 9,
      font: fontRegular,
      color: mutedText,
    });
  }

  if (input.validDays && input.validDays > 0) {
    drawRightAlignedText(
      page,
      `Valid for ${input.validDays} days`,
      width - margin - 14,
      cursorY - 35,
      fontBold,
      9.5,
      mutedText
    );
  }

  cursorY -= infoCardH + 24;

  // 3. Optional Calculator KPI Summary Grid (for Calculator Presets)
  if (input.metrics && input.metrics.length > 0) {
    page.drawText("ESTIMATE SUMMARY", {
      x: margin,
      y: cursorY,
      size: 9,
      font: fontBold,
      color: primary,
    });
    cursorY -= 14;

    const cols = 2;
    const gap = 12;
    const cardW = (contentWidth - gap) / cols;
    const cardH = 48;

    for (let i = 0; i < input.metrics.length; i++) {
      const m = input.metrics[i];
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = margin + col * (cardW + gap);
      const y = cursorY - row * (cardH + 10) - cardH;

      page.drawRectangle({
        x,
        y,
        width: cardW,
        height: cardH,
        color: m.highlight ? primary : surfaceBg,
        borderColor: m.highlight ? primary : borderLight,
        borderWidth: 1,
      });

      page.drawText(toWinAnsiSafe(m.label).slice(0, 38), {
        x: x + 12,
        y: y + cardH - 16,
        size: 8.5,
        font: fontRegular,
        color: m.highlight ? rgb(0.92, 0.95, 1) : mutedText,
      });

      page.drawText(toWinAnsiSafe(m.value).slice(0, 32), {
        x: x + 12,
        y: y + 12,
        size: 13,
        font: fontBold,
        color: m.highlight ? rgb(1, 1, 1) : darkText,
      });
    }

    const rowsUsed = Math.ceil(input.metrics.length / cols);
    cursorY -= rowsUsed * (cardH + 10) + 14;
  }

  // 4. Itemized Line Items Table (for Quotes / Invoices)
  if (input.items && input.items.length > 0) {
    const tableHeaderH = 26;
    page.drawRectangle({
      x: margin,
      y: cursorY - tableHeaderH,
      width: contentWidth,
      height: tableHeaderH,
      color: primary,
    });

    const colItemX = margin + 10;
    const colQtyRight = margin + contentWidth - 185;
    const colPriceRight = margin + contentWidth - 95;
    const colTotalRight = margin + contentWidth - 10;

    page.drawText("ITEM / DESCRIPTION", {
      x: colItemX,
      y: cursorY - 17,
      size: 8.5,
      font: fontBold,
      color: rgb(1, 1, 1),
    });
    drawRightAlignedText(page, "QTY", colQtyRight, cursorY - 17, fontBold, 8.5, rgb(1, 1, 1));
    drawRightAlignedText(page, "UNIT PRICE", colPriceRight, cursorY - 17, fontBold, 8.5, rgb(1, 1, 1));
    drawRightAlignedText(page, "TOTAL", colTotalRight, cursorY - 17, fontBold, 8.5, rgb(1, 1, 1));

    cursorY -= tableHeaderH;

    for (let idx = 0; idx < input.items.length; idx++) {
      const item = input.items[idx];
      if (cursorY < 175) break; // keep single-page clean

      const descLines = item.description ? wrapText(item.description, fontRegular, 8, 250).slice(0, 2) : [];
      const rowH = descLines.length > 0 ? 28 + descLines.length * 10 : 28;

      if (idx % 2 === 1) {
        page.drawRectangle({
          x: margin,
          y: cursorY - rowH,
          width: contentWidth,
          height: rowH,
          color: surfaceBg,
        });
      }

      page.drawLine({
        start: { x: margin, y: cursorY - rowH },
        end: { x: margin + contentWidth, y: cursorY - rowH },
        thickness: 0.6,
        color: borderLight,
      });

      page.drawText(toWinAnsiSafe(item.name).slice(0, 48), {
        x: colItemX,
        y: cursorY - 17,
        size: 10,
        font: fontBold,
        color: darkText,
      });

      for (let dIdx = 0; dIdx < descLines.length; dIdx++) {
        page.drawText(descLines[dIdx], {
          x: colItemX,
          y: cursorY - 29 - dIdx * 10,
          size: 8,
          font: fontRegular,
          color: mutedText,
        });
      }

      const lineTotal = item.quantity * item.unitPrice;
      drawRightAlignedText(page, String(item.quantity), colQtyRight, cursorY - 17, fontRegular, 9.5, darkText);
      drawRightAlignedText(
        page,
        formatCurrency(item.unitPrice, input.brand.currency),
        colPriceRight,
        cursorY - 17,
        fontRegular,
        9.5,
        darkText
      );
      drawRightAlignedText(
        page,
        formatCurrency(lineTotal, input.brand.currency),
        colTotalRight,
        cursorY - 17,
        fontBold,
        9.5,
        darkText
      );

      cursorY -= rowH;
    }

    // Totals block
    cursorY -= 14;
    const totals = computeQuoteTotals(input.items, input.discountPercent, input.taxPercent);
    const summaryLabelX = margin + contentWidth - 190;
    const summaryRightX = margin + contentWidth - 10;

    page.drawText("Subtotal", { x: summaryLabelX, y: cursorY, size: 9.5, font: fontRegular, color: mutedText });
    drawRightAlignedText(
      page,
      formatCurrency(totals.subtotal, input.brand.currency),
      summaryRightX,
      cursorY,
      fontRegular,
      9.5,
      darkText
    );
    cursorY -= 16;

    if (totals.discountAmount > 0) {
      page.drawText(`Discount (${totals.discountPercent}%)`, {
        x: summaryLabelX,
        y: cursorY,
        size: 9.5,
        font: fontRegular,
        color: mutedText,
      });
      drawRightAlignedText(
        page,
        `-${formatCurrency(totals.discountAmount, input.brand.currency)}`,
        summaryRightX,
        cursorY,
        fontRegular,
        9.5,
        rgb(0.08, 0.5, 0.24)
      );
      cursorY -= 16;
    }

    if (totals.taxAmount > 0) {
      page.drawText(`Tax / GST (${totals.taxPercent}%)`, {
        x: summaryLabelX,
        y: cursorY,
        size: 9.5,
        font: fontRegular,
        color: mutedText,
      });
      drawRightAlignedText(
        page,
        formatCurrency(totals.taxAmount, input.brand.currency),
        summaryRightX,
        cursorY,
        fontRegular,
        9.5,
        darkText
      );
      cursorY -= 16;
    }

    const totalBoxH = 32;
    page.drawRectangle({
      x: summaryLabelX - 12,
      y: cursorY - totalBoxH + 10,
      width: 212,
      height: totalBoxH,
      color: primary,
    });

    page.drawText("TOTAL", {
      x: summaryLabelX,
      y: cursorY - 10,
      size: 11,
      font: fontBold,
      color: rgb(1, 1, 1),
    });
    drawRightAlignedText(
      page,
      formatCurrency(totals.grandTotal, input.brand.currency),
      summaryRightX,
      cursorY - 10,
      fontBold,
      12.5,
      rgb(1, 1, 1)
    );
    cursorY -= totalBoxH + 14;
  }

  // 5. Payment & Notes Section
  const notesToRender: string[] = [];
  if (input.brand.paymentNote) {
    notesToRender.push(`Payment Details: ${input.brand.paymentNote}`);
  }
  if (input.notes && input.notes.length > 0) {
    notesToRender.push(...input.notes);
  }

  if (notesToRender.length > 0 && cursorY > 95) {
    page.drawText("NOTES & TERMS", {
      x: margin,
      y: cursorY,
      size: 8.5,
      font: fontBold,
      color: primary,
    });
    cursorY -= 14;

    for (const note of notesToRender) {
      const wrapped = wrapText(`- ${note}`, fontRegular, 8.5, contentWidth);
      for (const line of wrapped) {
        if (cursorY < 72) break;
        page.drawText(line, { x: margin, y: cursorY, size: 8.5, font: fontRegular, color: mutedText });
        cursorY -= 12;
      }
    }
  }

  // 6. Footer
  page.drawLine({
    start: { x: margin, y: 52 },
    end: { x: width - margin, y: 52 },
    thickness: 0.75,
    color: borderLight,
  });

  page.drawText(
    toWinAnsiSafe(`Thank you for your business - ${input.brand.companyName || "QuoteCraft"}`),
    { x: margin, y: 34, size: 8.5, font: fontRegular, color: mutedText }
  );

  if (input.showWatermark) {
    drawRightAlignedText(
      page,
      "Generated with QuoteCraft PDF (Free Tier)",
      width - margin,
      34,
      fontRegular,
      8,
      rgb(0.55, 0.6, 0.68)
    );
  }

  return await pdfDoc.save();
}
