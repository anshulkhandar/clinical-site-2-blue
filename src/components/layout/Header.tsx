"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { getNavigationData, getSiteData } from "@/lib/data/clinic-data";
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
        className={`sticky top-0 z-40 w-full transition-[background-color,box-shadow] duration-150 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_1px_0_0_rgba(19,24,43,0.06),0_4px_16px_rgba(19,24,43,0.04)]"
            : "bg-white border-b border-[#e2e6f0]"
        }`}
      >
        <div className="container-clinic flex h-16 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#162044] font-display text-sm font-medium text-white">
              {site.shortInitials}
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-base font-medium text-[#13182b]">
                {site.siteName}
              </span>
              <span className="text-xs text-[#4e566e]">
                {site.tagline}
              </span>
            </span>
          </Link>

          <Navigation items={nav.items} />

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/contact"
              className="hidden md:inline-flex items-center justify-center rounded-[10px] bg-[#c85c29] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#b55022] active:scale-[0.98]"
            >
              {nav.bookCtaLabel}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#e2e6f0] text-[#13182b] md:hidden hover:bg-[#f6f7fb]"
              aria-label="Open navigation menu"
            >
              <Menu className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <div className="h-[2px] w-full bg-transparent overflow-hidden" aria-hidden="true">
          <div className="scroll-progress-bar h-full w-full bg-[#c85c29]" />
        </div>
      </header>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        items={nav.items}
        bookLabel={nav.bookCtaLabel}
        clinicName={site.clinicName}
      />
    </>
  );
}
