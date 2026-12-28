"use client";

import Link from "next/link";
import { Calendar, Phone } from "lucide-react";
import { getSiteData } from "@/lib/data/clinic-data";
import { buildWhatsAppUrl } from "@/lib/whatsapp/whatsapp-utils";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function FloatingWhatsApp() {
  const site = getSiteData();
  const waHref = buildWhatsAppUrl();
  const telHref = `tel:${site.contactPhone.replace(/\s+/g, "")}`;

  return (
    <>
      {/* Desktop floating WhatsApp pill */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-30 hidden sm:flex h-13 w-13 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.38)] transition-transform hover:scale-105"
        aria-label="Chat on WhatsApp"
        title={`WhatsApp: ${site.whatsapp.display}`}
      >
        <WhatsAppIcon className="h-6 w-6" />
      </a>

      {/* Mobile sticky 3-action bar matching Doctor Vidya mobile experience */}
      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 border-t border-[#e2e2f0] bg-white shadow-[0_-4px_16px_rgba(14,10,52,0.08)] sm:hidden">
        <a
          href={telHref}
          className="flex flex-col items-center justify-center gap-0.5 py-2.5 text-[11px] font-semibold text-[#0e0a34]"
        >
          <Phone className="h-4 w-4 text-[#0f0164]" />
          <span>Call</span>
        </a>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 border-x border-[#e2e2f0] py-2.5 text-[11px] font-semibold text-[#1c9f4f]"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
        <Link
          href="/book"
          className="flex flex-col items-center justify-center gap-0.5 bg-[#0f0164] py-2.5 text-[11px] font-semibold text-white"
        >
          <Calendar className="h-4 w-4 text-[#ec7438]" />
          <span>Book</span>
        </Link>
      </div>
    </>
  );
}

