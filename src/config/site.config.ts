import siteData from "@/data/demo-clinic/site.json";

export const siteConfig = {
  name: siteData.siteName,
  clinicName: siteData.clinicName,
  tagline: siteData.tagline,
  description: siteData.description,
  url: siteData.siteUrl,
  whatsappNumber: siteData.whatsapp.number,
  whatsappDisplay: siteData.whatsapp.display,
  whatsappUrl: `https://wa.me/${siteData.whatsapp.countryCode}${siteData.whatsapp.number}`,
  receptionPhone: siteData.contactPhone,
  email: siteData.email,
  timezone: siteData.timezone,
  demoMode: siteData.demoMode,
} as const;

