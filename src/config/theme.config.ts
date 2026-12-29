/**
 * Refined editorial medical colour system inspired by https://www.doctorvidya.com/
 * Desaturated midnight navy + crisp porcelain + warm terracotta accent for calm clinical authority.
 */
export const themeConfig = {
  brandName: "Mehta Internal Medicine Editorial Palette",
  fonts: {
    display: "'Source Serif 4', Georgia, serif",
    body: "'Plus Jakarta Sans', system-ui, sans-serif",
    devanagari: "'Noto Sans Devanagari', 'Plus Jakarta Sans', system-ui, sans-serif",
  },
  colors: {
    pageBackground: "#ffffff",
    sectionBackground: "#f6f7fb",
    primaryText: "#13182b",
    secondaryText: "#4e566e",
    primaryAccent: "#162044",
    primaryDark: "#0e152e",
    primaryBright: "#24346b",
    secondaryAccent: "#c85c29",
    eyebrowAccent: "#a8481c",
    cardBackground: "#ffffff",
    cardBorder: "#e2e6f0",
    buttonBackground: "#c85c29",
    buttonText: "#ffffff",
    mutedBackground: "#eef0f6",
    surfaceHighlight: "#eaedf7",
    surfaceSoft: "#f8f9fc",
    whatsapp: "#1f9d55",
    whatsappInk: "#167940",
    success: "#167940",
    error: "#b42318",
  },
  radii: {
    button: "10px",
    card: "14px",
    faq: "20px",
    pill: "9999px",
  },
} as const;

export type ThemeConfig = typeof themeConfig;
