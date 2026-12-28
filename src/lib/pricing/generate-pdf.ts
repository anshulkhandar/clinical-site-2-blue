"use client";

import { jsPDF } from "jspdf";
import type { ClinicRegistrationData, RateListData, SiteConfigData, SupportedLanguage } from "@/types/clinic";
import { formatINR, getRatePdfLabels } from "./pricing-utils";

async function ensureDevanagariFontLoaded(): Promise<void> {
  if (typeof document === "undefined") return;
  try {
    const alreadyLoaded = Array.from(document.fonts).some(
      (f) => f.family.includes("Noto Sans Devanagari") && f.status === "loaded"
    );
    if (!alreadyLoaded) {
      const font = new FontFace(
        "Noto Sans Devanagari",
        "url(/fonts/devanagari/NotoSansDevanagari-Variable.ttf)"
      );
      const loaded = await font.load();
      document.fonts.add(loaded);
    }
    await document.fonts.ready;
  } catch {
    // Fallback to system Devanagari font if network/font loading fails
  }
}

function loadSvgImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Generates an A4 multi-page PDF using Canvas 2D + jsPDF so that browser-native
 * HarfBuzz shaping renders Marathi and Hindi Devanagari conjuncts accurately.
 */
export async function generateRateCardPDF(options: {
  rateList: RateListData;
  site: SiteConfigData;
  clinicReg: ClinicRegistrationData;
  language: SupportedLanguage;
}): Promise<void> {
  const { rateList, site, clinicReg, language } = options;
  await ensureDevanagariFontLoaded();
  const logoImg = await loadSvgImage(site.logo);
  const labels = getRatePdfLabels(language);

  // High-DPI A4 canvas (150 DPI equivalent -> crisp & compact PDF file size)
  const W = 1240;
  const H = 1754;
  const PAD = 68;
  const CONTENT_W = W - PAD * 2;
  const FOOTER_Y = H - 92;

  const fontStack = '"Noto Sans Devanagari", Inter, system-ui, sans-serif';
  const displayStack = 'Fraunces, Georgia, "Noto Sans Devanagari", serif';

  const pages: HTMLCanvasElement[] = [];

  const createPage = (pageNum: number) => {
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d")!;

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);

    // Top Navy Header Band
    const headerH = pageNum === 1 ? 228 : 118;
    ctx.fillStyle = "#0f0164";
    ctx.fillRect(0, 0, W, headerH);

    // Subtle coral accent bar along header bottom
    ctx.fillStyle = "#ec7438";
    ctx.fillRect(0, headerH - 6, W, 6);

    if (logoImg) {
      ctx.drawImage(logoImg, PAD, pageNum === 1 ? 34 : 24, pageNum === 1 ? 64 : 46, pageNum === 1 ? 64 : 46);
    }

    const textStartX = logoImg ? PAD + (pageNum === 1 ? 82 : 62) : PAD;

    if (pageNum === 1) {
      ctx.fillStyle = "#ffffff";
      ctx.font = `700 32px ${displayStack}`;
      ctx.fillText(site.clinicName, textStartX, 64);

      ctx.fillStyle = "#ecebfa";
      ctx.font = `500 20px ${fontStack}`;
      ctx.fillText(`${site.siteName} · ${site.tagline} · ${site.primaryLocationShort}`, textStartX, 96);

      ctx.fillStyle = "#ec7438";
      ctx.font = `700 22px ${fontStack}`;
      ctx.fillText(labels.title, PAD, 152);

      ctx.fillStyle = "#e2e2f0";
      ctx.font = `400 18px ${fontStack}`;
      ctx.fillText(labels.subtitle, PAD, 184);

      // Metadata strip below header
      ctx.fillStyle = "#f5f5fb";
      ctx.fillRect(PAD, 248, CONTENT_W, 88);
      ctx.strokeStyle = "#e2e2f0";
      ctx.lineWidth = 2;
      ctx.strokeRect(PAD, 248, CONTENT_W, 88);

      ctx.fillStyle = "#0e0a34";
      ctx.font = `600 17px ${fontStack}`;
      ctx.fillText(`${labels.regLabel}: ${clinicReg.registrationNumber}`, PAD + 22, 282);
      ctx.fillText(`${labels.lastUpdated}: ${rateList.lastUpdated}`, W - PAD - 290, 282);

      ctx.fillStyle = "#4e4c6c";
      ctx.font = `500 16px ${fontStack}`;
      ctx.fillText(
        `${labels.whatsappLabel}: ${site.whatsapp.display}  |  Reception: ${site.contactPhone}`,
        PAD + 22,
        314
      );

      // Demo Banner
      ctx.fillStyle = "#fff5ef";
      ctx.fillRect(PAD, 352, CONTENT_W, 42);
      ctx.strokeStyle = "#ec7438";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(PAD, 352, CONTENT_W, 42);
      ctx.fillStyle = "#b24c14";
      ctx.font = `600 15px ${fontStack}`;
      ctx.fillText(labels.demoBanner, PAD + 18, 379);

      return { canvas, ctx, cursorY: 424 };
    }

    // Subsequent pages compact header
    ctx.fillStyle = "#ffffff";
    ctx.font = `700 24px ${displayStack}`;
    ctx.fillText(`${site.clinicName} — ${labels.title}`, textStartX, 56);
    ctx.fillStyle = "#ecebfa";
    ctx.font = `400 16px ${fontStack}`;
    ctx.fillText(`${labels.regLabel}: ${clinicReg.registrationNumber}`, textStartX, 86);

    return { canvas, ctx, cursorY: 156 };
  };

  let pageNum = 1;
  let current = createPage(pageNum);
  pages.push(current.canvas);

  const ensureSpace = (needed: number) => {
    if (current.cursorY + needed > FOOTER_Y - 24) {
      pageNum += 1;
      current = createPage(pageNum);
      pages.push(current.canvas);
    }
  };

  for (const cat of rateList.categories) {
    ensureSpace(120);

    // Category Section Bar
    current.ctx.fillStyle = "#ecebfa";
    current.ctx.fillRect(PAD, current.cursorY, CONTENT_W, 46);
    current.ctx.fillStyle = "#0f0164";
    current.ctx.fillRect(PAD, current.cursorY, 6, 46);
    current.ctx.font = `700 22px ${fontStack}`;
    current.ctx.fillText(cat.label[language], PAD + 22, current.cursorY + 31);
    current.cursorY += 56;

    // Table Header
    current.ctx.fillStyle = "#f7f7fc";
    current.ctx.fillRect(PAD, current.cursorY, CONTENT_W, 38);
    current.ctx.strokeStyle = "#e2e2f0";
    current.ctx.lineWidth = 1.5;
    current.ctx.strokeRect(PAD, current.cursorY, CONTENT_W, 38);

    current.ctx.fillStyle = "#4e4c6c";
    current.ctx.font = `700 15px ${fontStack}`;
    current.ctx.fillText(labels.serviceCol, PAD + 16, current.cursorY + 25);
    current.ctx.fillText(labels.unitCol, PAD + 680, current.cursorY + 25);
    current.ctx.textAlign = "right";
    current.ctx.fillText(labels.chargeCol, W - PAD - 16, current.cursorY + 25);
    current.ctx.textAlign = "left";
    current.cursorY += 38;

    for (const item of cat.items) {
      current.ctx.font = `600 18px ${fontStack}`;
      const nameLines = wrapText(current.ctx, item.name[language], 630);
      current.ctx.font = `400 15px ${fontStack}`;
      const descLines = wrapText(current.ctx, item.description[language], 630);
      const notesLines = item.notes?.[language]
        ? wrapText(current.ctx, `Note: ${item.notes[language]}`, 630)
        : [];

      const rowH =
        24 +
        nameLines.length * 24 +
        descLines.length * 21 +
        (notesLines.length ? notesLines.length * 20 + 6 : 0) +
        14;

      ensureSpace(rowH);

      const startY = current.cursorY;
      current.ctx.strokeStyle = "#e2e2f0";
      current.ctx.lineWidth = 1;
      current.ctx.strokeRect(PAD, startY, CONTENT_W, rowH);

      let y = startY + 28;
      current.ctx.fillStyle = "#0e0a34";
      current.ctx.font = `600 18px ${fontStack}`;
      for (const line of nameLines) {
        current.ctx.fillText(line, PAD + 16, y);
        y += 24;
      }

      current.ctx.fillStyle = "#4e4c6c";
      current.ctx.font = `400 15px ${fontStack}`;
      for (const line of descLines) {
        current.ctx.fillText(line, PAD + 16, y);
        y += 21;
      }

      if (notesLines.length > 0) {
        y += 4;
        current.ctx.fillStyle = "#b24c14";
        current.ctx.font = `500 14px ${fontStack}`;
        for (const line of notesLines) {
          current.ctx.fillText(line, PAD + 16, y);
          y += 20;
        }
      }

      // Unit & Price columns
      current.ctx.fillStyle = "#4e4c6c";
      current.ctx.font = `500 15px ${fontStack}`;
      current.ctx.fillText(item.unit[language], PAD + 680, startY + 32);

      current.ctx.fillStyle = "#0f0164";
      current.ctx.font = `700 20px ${fontStack}`;
      current.ctx.textAlign = "right";
      current.ctx.fillText(formatINR(item.price), W - PAD - 16, startY + 34);
      current.ctx.textAlign = "left";

      current.cursorY += rowH;
    }

    current.cursorY += 28;
  }

  // Stamp footer on every page
  pages.forEach((canvas, idx) => {
    const ctx = canvas.getContext("2d")!;
    ctx.strokeStyle = "#e2e2f0";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(PAD, FOOTER_Y);
    ctx.lineTo(W - PAD, FOOTER_Y);
    ctx.stroke();

    ctx.fillStyle = "#4e4c6c";
    ctx.font = `400 14px ${fontStack}`;
    const footerLines = wrapText(ctx, labels.footerDisclaimer, CONTENT_W - 140);
    footerLines.slice(0, 2).forEach((line, i) => {
      ctx.fillText(line, PAD, FOOTER_Y + 26 + i * 20);
    });

    ctx.textAlign = "right";
    ctx.font = `600 14px ${fontStack}`;
    ctx.fillStyle = "#0f0164";
    ctx.fillText(`${labels.pageLabel} ${idx + 1} / ${pages.length}`, W - PAD, FOOTER_Y + 28);
    ctx.textAlign = "left";
  });

  const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  pages.forEach((canvas, idx) => {
    if (idx > 0) pdf.addPage();
    const imgData = canvas.toDataURL("image/png");
    pdf.addImage(imgData, "PNG", 0, 0, 210, 297);
  });

  pdf.save(`Mehta-Clinic-Rate-Card-${language}.pdf`);
}

