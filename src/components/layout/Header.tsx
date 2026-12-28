"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { getNavigationData, getSiteData } from "@/lib/data/clinic-data";
import { buildWhatsAppUrl } from "@/lib/whatsapp/whatsapp-utils";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Navigation } from "./Navigation";
import { MobileNavigation } from "./MobileNavigation";

export function Header() {
  const site = getSiteData();
  const nav = getNavigationData();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-200 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_1px_0_0_rgba(14,10,52,0.06),0_4px_16px_rgba(14,10,52,0.05)]"
            : "bg-white border-b border-[#e2e2f0]/70"
        }`}
      >
        <div className="container-clinic flex h-[68px] items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0f0164] font-display text-sm font-semibold text-white transition-transform group-hover:scale-105">
              {site.shortInitials}
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-[17px] font-semibold text-[#0e0a34]">
                {site.siteName}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#4e4c6c]">
                {site.tagline}
              </span>
            </span>
          </Link>

          <Navigation items={nav.items} />

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#e2e2f0] text-[#1c9f4f] transition-colors hover:bg-[#f0fdf4]"
              aria-label="WhatsApp Clinic"
              title="Message on WhatsApp"
            >
              <WhatsAppIcon className="h-4 w-4" />
            </a>

            <Link
              href="/book"
              className="hidden sm:inline-flex items-center justify-center rounded-[10px] bg-[#ec7438] px-4 py-2 text-[13.5px] font-semibold text-[#0f0164] shadow-sm transition-all hover:brightness-95"
            >
              {nav.bookCtaLabel}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#e2e2f0] text-[#0e0a34] lg:hidden hover:bg-[#f5f5fb]"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Scroll progress bar driven by StringTune StringProgress (--scroll-progress) */}
        <div className="h-[2px] w-full bg-transparent overflow-hidden" aria-hidden="true">
          <div className="scroll-progress-bar h-full w-full bg-[#ec7438]" />
        </div>
      </header>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        items={nav.items}
        bookLabel={nav.bookCtaLabel}
        whatsappLabel={nav.whatsappCtaLabel}
        phone={site.contactPhone}
        clinicName={site.clinicName}
      />
    </>
  );
}

