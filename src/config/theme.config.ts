/**
 * Color system sampled directly from https://www.doctorvidya.com/ (desktop & mobile inspection).
 *
 * Measured reference tokens:
 * - Page Background: #ffffff (rgb(255, 255, 255))
 * - Alt Section Background: #f5f5fb (rgb(245, 245, 251))
 * - Surface 2 (Subtle Card / Pill): #f7f7fc (rgb(247, 247, 252))
 * - Primary Brand (Deep Indigo Navy): #0f0164 (rgb(15, 1, 100))
 * - Primary Dark (Gradient Stop): #090044 / #090042 (rgb(9, 0, 68))
 * - Primary Bright (Hover / Link): #2a1c9a (rgb(42, 28, 154))
 * - Primary Light (Icon Badge Tint): #ecebfa (rgb(236, 235, 250))
 * - Primary Text (Ink): #0e0a34 (rgb(14, 10, 52))
 * - Secondary Text (Slate): #4e4c6c (rgb(78, 76, 108))
 * - Primary Accent (Coral Orange CTA): #ec7438 (rgb(236, 116, 56))
 * - Eyebrow Accent Text (Warm Terracotta): #b24c14
 * - Card Border / Divider: #e2e2f0 (rgb(226, 226, 240))
 * - Muted Soft Surface: #f1f1f9 (rgb(241, 241, 249))
 * - WhatsApp Green: #25d366 (hover/icon #1c9f4f)
 * - Success / Error: #1e7149 / #b42318
 */
export const themeConfig = {
  brandName: "Doctor Vidya Reference Palette",
  fonts: {
    display: "Fraunces, Georgia, serif",
    body: "Inter, system-ui, sans-serif",
    devanagari: "'Noto Sans Devanagari', Inter, system-ui, sans-serif",
  },
  colors: {
    pageBackground: "#ffffff",
    sectionBackground: "#f5f5fb",
    primaryText: "#0e0a34",
    secondaryText: "#4e4c6c",
    primaryAccent: "#0f0164",
    primaryDark: "#090044",
    primaryBright: "#2a1c9a",
    secondaryAccent: "#ec7438",
    eyebrowAccent: "#b24c14",
    cardBackground: "#ffffff",
    cardBorder: "#e2e2f0",
    buttonBackground: "#ec7438",
    buttonText: "#0f0164",
    mutedBackground: "#f1f1f9",
    surfaceHighlight: "#ecebfa",
    surfaceSoft: "#f7f7fc",
    whatsapp: "#25d366",
    whatsappInk: "#1c9f4f",
    success: "#1e7149",
    error: "#b42318",
  },
  radii: {
    button: "10px",
    card: "14px",
    faq: "24px",
    pill: "9999px",
  },
} as const;

export type ThemeConfig = typeof themeConfig;

