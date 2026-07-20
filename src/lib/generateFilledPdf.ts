import { PDFDocument, PDFFont, PDFPage, StandardFonts, rgb } from "pdf-lib";
import type { FormTemplate, PdfTextPlacement } from "@/data/formTemplates";

export type FormValues = Record<string, string | string[]>;

const printableValue = (value: string) => value
  .replace(/[–—]/g, "-")
  .replace(/[“”]/g, '"')
  .replace(/[‘’]/g, "'")
  .replace(/[^\x20-\x7EÀ-ÿ]/g, "?");

const formatValue = (placement: PdfTextPlacement, raw: string) => {
  let day: string | undefined;
  let month: string | undefined;
  let year: string | undefined;

  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) [year, month, day] = raw.split("-");
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(raw)) [day, month, year] = raw.split("/");

  if (placement.datePart && day && month && year) return { day, month, year }[placement.datePart];
  if (placement.field.toLowerCase().includes("data") && day && month && year) return `${day}/${month}/${year}`;
  return raw;
};

const wrapText = (value: string, font: PDFFont, size: number, maxWidth: number, maxLines = 1) => {
  const paragraphs = value.split(/\n+/);
  const lines: string[] = [];

  for (const paragraph of paragraphs) {
    const words = paragraph.trim().split(/\s+/).filter(Boolean);
    let current = "";

    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        current = word;
      }
      if (lines.length >= maxLines) break;
    }

    if (current && lines.length < maxLines) lines.push(current);
    if (lines.length >= maxLines) break;
  }

  return lines;
};

const drawPlacement = (page: PDFPage, font: PDFFont, placement: PdfTextPlacement, rawValue: string) => {
  const formattedValue = formatValue(placement, rawValue).trim();
  const value = printableValue(`${placement.prefix ?? ""}${formattedValue}`);
  if (!value) return;

  const maxWidth = placement.maxWidth ?? 200;
  const maxLines = placement.maxLines ?? 1;
  let size = placement.size ?? 7.4;
  let lines = wrapText(value, font, size, maxWidth, maxLines);

  while (size > 5.2 && lines.some((line) => font.widthOfTextAtSize(line, size) > maxWidth)) {
    size -= 0.25;
    lines = wrapText(value, font, size, maxWidth, maxLines);
  }

  const lineHeight = placement.lineHeight ?? size + 1.6;
  lines.forEach((line, index) => {
    const lineWidth = font.widthOfTextAtSize(line, size);
    const x = placement.align === "center" ? placement.x + Math.max(0, (maxWidth - lineWidth) / 2) : placement.x;
    page.drawText(line, {
      x,
      y: placement.y - index * lineHeight,
      size,
      font,
      color: rgb(0.07, 0.12, 0.18),
    });
  });
};

export const buildFilledPdf = async (
  template: FormTemplate,
  values: FormValues,
  sourceBytes: ArrayBuffer | Uint8Array,
) => {
  const pdfDoc = await PDFDocument.load(sourceBytes);
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const pages = pdfDoc.getPages();

  template.erasePlacements?.forEach((placement) => {
    if (!pages[placement.page]) return;
    if (placement.field) {
      const value = values[placement.field];
      const hasValue = Array.isArray(value) ? value.length > 0 : Boolean(value?.trim());
      if (!hasValue) return;
    }
    pages[placement.page].drawRectangle({
      x: placement.x,
      y: placement.y,
      width: placement.width,
      height: placement.height,
      color: rgb(1, 1, 1),
    });
  });

  template.textPlacements.forEach((placement) => {
    const value = values[placement.field];
    if (typeof value === "string" && pages[placement.page]) {
      drawPlacement(pages[placement.page], font, placement, value);
    }
  });

  template.markPlacements.forEach((placement) => {
    const value = values[placement.field];
    const selected = Array.isArray(value) ? value.includes(placement.option) : value === placement.option;
    if (!selected || !pages[placement.page]) return;

    pages[placement.page].drawText("X", {
      x: placement.x,
      y: placement.y,
      size: placement.size ?? 8,
      font: boldFont,
      color: rgb(0.07, 0.12, 0.18),
    });
  });

  return pdfDoc.save();
};

export const generateFilledPdf = async (
  template: FormTemplate,
  values: FormValues,
) => {
  const response = await fetch(template.pdfPath);
  if (!response.ok) throw new Error("Não foi possível carregar o modelo do PDF.");

  const sourceBytes = await response.arrayBuffer();
  const bytes = await buildFilledPdf(template, values, sourceBytes);
  const blob = new Blob([bytes], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = template.fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
};
