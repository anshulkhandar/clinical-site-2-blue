"use client";

import { getSiteData } from "@/lib/data/clinic-data";
import { buildWhatsAppUrl } from "@/lib/whatsapp/whatsapp-utils";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function FloatingWhatsApp() {
  const site = getSiteData();

  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-20 right-4 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-[#1f9d55] text-white shadow-[0_8px_24px_rgba(19,24,43,0.16)] transition-transform duration-150 active:scale-[0.97] md:bottom-6 md:right-6"
      aria-label="Chat on WhatsApp"
      title={`WhatsApp: ${site.whatsapp.display}`}
    >
      <WhatsAppIcon className="h-5 w-5" />
    </a>
  );
}
