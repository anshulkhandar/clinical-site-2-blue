import siteData from "@/data/demo-clinic/site.json";

export interface BookingMessagePayload {
  name?: string;
  phone?: string;
  consultationType?: string;
  service?: string;
  location?: string;
  preferredDate?: string;
  notes?: string;
}

export function getWhatsAppBaseUrl(): string {
  const { countryCode, number } = siteData.whatsapp;
  return `https://wa.me/${countryCode}${number}`;
}

export function buildWhatsAppUrl(message?: string): string {
  const text = (message && message.trim()) || siteData.whatsapp.defaultMessage;
  return `${getWhatsAppBaseUrl()}?text=${encodeURIComponent(text)}`;
}

export function buildConsultationWhatsAppMessage(payload: BookingMessagePayload): string {
  const lines = ["Hello, I would like to request a consultation.", ""];

  if (payload.name?.trim()) lines.push(`Name: ${payload.name.trim()}`);
  if (payload.phone?.trim()) lines.push(`Phone: ${payload.phone.trim()}`);
  if (payload.consultationType?.trim()) {
    lines.push(`Consultation Type: ${payload.consultationType.trim()}`);
  }
  if (payload.service?.trim()) lines.push(`Service: ${payload.service.trim()}`);
  if (payload.location?.trim()) lines.push(`Clinic Location: ${payload.location.trim()}`);
  if (payload.preferredDate?.trim()) lines.push(`Preferred Date: ${payload.preferredDate.trim()}`);
  if (payload.notes?.trim()) lines.push(`Notes: ${payload.notes.trim()}`);

  lines.push("", "Please let me know the available options.");
  return lines.join("\n");
}

