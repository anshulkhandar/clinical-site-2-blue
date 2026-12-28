"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Building2,
  Calendar,
  Clock,
  GraduationCap,
  IndianRupee,
  MapPin,
  Phone,
} from "lucide-react";
import { gsap, registerGsapPlugins, useGSAP } from "@/animations/gsap/register";
import { animateHeroEntrance } from "@/animations/gsap/hero";
import { buildWhatsAppUrl } from "@/lib/whatsapp/whatsapp-utils";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import type { ClinicLocation, DoctorData, SiteConfigData } from "@/types/clinic";

const FACT_ICONS = [GraduationCap, Building2, Clock, IndianRupee];

export function HeroSection({
  doctor,
  site,
  locations,
}: {
  doctor: DoctorData;
  site: SiteConfigData;
  locations: ClinicLocation[];
}) {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (!heroRef.current) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        animateHeroEntrance(heroRef.current!);
      });
      return () => mm.revert();
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-white border-b border-[#e2e2f0]/70"
    >
      {/* Right-hand deep navy panel on desktop matching Doctor Vidya's signature split */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[39%] bg-[#0f0164] lg:block"
        aria-hidden="true"
      />

      <div className="container-clinic relative z-10 py-10 sm:py-14 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Doctor Introduction & Quick Facts */}
          <div className="lg:col-span-7 lg:pr-6">
            {/* Mobile compact portrait + headline pairing */}
            <div className="flex items-center gap-4 lg:hidden mb-4">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-[#ecebfa] bg-[#f5f5fb]">
                <Image
                  src={doctor.photograph}
                  alt={`${doctor.fullName}, ${doctor.qualifications}`}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div>
                <span className="eyebrow-label text-[10px]">
                  {doctor.heroEyebrow}
                </span>
                <p className="mt-1 text-xs font-medium text-[#4e4c6c]">
                  {doctor.qualifications}
                </p>
              </div>
            </div>

            <div className="gsap-hero-eyebrow hidden lg:block mb-4">
              <span className="eyebrow-label">{doctor.heroEyebrow}</span>
            </div>

            <h1 className="gsap-hero-title font-display text-[2.25rem] leading-[1.1] font-normal tracking-tight text-[#0e0a34] sm:text-5xl lg:text-[3.75rem]">
              {doctor.fullName}
              <span className="mt-2 block text-[1.5rem] font-normal text-[#4e4c6c] sm:text-[2rem] lg:text-[2.1rem]">
                {doctor.speciality}
              </span>
            </h1>

            <p className="gsap-hero-body mt-5 max-w-xl text-base leading-relaxed text-[#4e4c6c] sm:text-[17px]">
              {doctor.heroDescription}
            </p>

            {/* Primary CTAs */}
            <div className="gsap-hero-ctas mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/book"
                className="inline-flex items-center gap-2 rounded-[10px] bg-[#ec7438] px-5 py-3 text-sm font-semibold text-[#0f0164] shadow-[0_8px_24px_rgba(236,116,56,0.2)] transition-all hover:brightness-95"
              >
                <Calendar className="h-4 w-4" />
                <span>Book a Visit</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[10px] border border-[#e2e2f0] bg-white px-5 py-3 text-sm font-semibold text-[#0e0a34] shadow-sm transition-colors hover:border-[#25d366] hover:bg-[#f0fdf4]"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#1c9f4f]" />
                <span>WhatsApp the Clinic</span>
              </a>

              <a
                href={`tel:${site.contactPhone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 px-2 py-2 text-sm font-medium text-[#0e0a34] hover:text-[#0f0164]"
              >
                <Phone className="h-4 w-4 text-[#4e4c6c]" />
                <span>{site.contactPhone}</span>
              </a>
            </div>

            {/* Compact 2x2 credentials & OPD blocks */}
            <div className="mt-8 grid gap-4 border-t border-[#e2e2f0] pt-7 sm:grid-cols-2">
              {doctor.heroFacts.map((fact, idx) => {
                const Icon = FACT_ICONS[idx % FACT_ICONS.length];
                return (
                  <div
                    key={fact.label}
                    className="gsap-hero-fact flex items-start gap-3"
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#ecebfa] text-[#0f0164]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#4e4c6c]">
                        {fact.label}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-[#0e0a34]">
                        {fact.value}
                      </p>
                      {fact.subvalue && (
                        <p className="text-xs text-[#4e4c6c]">{fact.subvalue}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Doctor Portrait & Overlapping Clinic Quick Cards */}
          <div className="lg:col-span-5 relative">
            <div className="gsap-hero-portrait relative mx-auto max-w-md lg:max-w-none">
              <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-[18px] border-2 border-white/80 bg-[#ecebfa] shadow-[0_16px_40px_rgba(14,10,52,0.18)]">
                <Image
                  src={doctor.photograph}
                  alt={`${doctor.fullName} — ${doctor.qualifications}`}
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Overlapping Location Quick Cards matching Doctor Vidya's right column */}
              <div className="relative z-10 -mt-10 mx-3 space-y-2.5 sm:mx-5">
                {locations.map((loc) => (
                  <div
                    key={loc.id}
                    className="gsap-hero-clinic-card rounded-[14px] border border-[#e2e2f0] bg-white p-3.5 shadow-[0_8px_24px_rgba(14,10,52,0.08)]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-display text-[15px] font-semibold text-[#0e0a34]">
                          {loc.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[#4e4c6c]">
                          {loc.address} · {loc.landmark}
                        </p>
                      </div>
                      <a
                        href={loc.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#0f0164] px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#2a1c9a]"
                      >
                        <MapPin className="h-3 w-3 text-[#ec7438]" />
                        <span>Directions</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

