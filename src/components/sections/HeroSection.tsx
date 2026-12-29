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
} from "lucide-react";
import { gsap, registerGsapPlugins, useGSAP } from "@/animations/gsap/register";
import { animateHeroEntrance } from "@/animations/gsap/hero";
import type { ClinicLocation, DoctorData, SiteConfigData } from "@/types/clinic";

const FACT_ICONS = [GraduationCap, Building2, Clock, IndianRupee];

export function HeroSection({
  doctor,
  locations,
}: {
  doctor: DoctorData;
  site?: SiteConfigData;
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
      className="relative overflow-hidden bg-white border-b border-[#e2e6f0]/70"
    >
      {/* Right-hand deep navy panel on desktop matching Doctor Vidya's signature split */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[39%] navy-band lg:block"
        aria-hidden="true"
      />

      <div className="container-clinic relative z-10 py-10 sm:py-14 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Doctor Introduction & Quick Facts */}
          <div className="lg:col-span-7 lg:pr-6">
            {/* Mobile compact portrait + headline pairing */}
            <div className="flex items-center gap-4 lg:hidden mb-4">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-[#eaedf7] bg-[#f6f7fb]">
                <Image
                  src={doctor.photograph}
                  alt={`${doctor.fullName}, ${doctor.qualifications}`}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div>
                <span className="eyebrow-label">
                  {doctor.heroEyebrow}
                </span>
                <p className="mt-1 text-xs font-medium text-[#4e566e]">
                  {doctor.qualifications}
                </p>
              </div>
            </div>

            <div className="gsap-hero-eyebrow hidden lg:block mb-4">
              <span className="eyebrow-label">{doctor.heroEyebrow}</span>
            </div>

            <h1 className="gsap-hero-title font-display text-4xl leading-[1.08] font-medium tracking-tight text-[#13182b] sm:text-5xl lg:text-[3.5rem]">
              {doctor.fullName}
              <span className="mt-2 block text-[1.4rem] font-normal text-[#4e566e] sm:text-[1.85rem] lg:text-[2rem]">
                {doctor.speciality}
              </span>
            </h1>

            <p className="gsap-hero-body mt-5 max-w-xl text-base leading-relaxed text-[#4e566e] sm:text-[17px]">
              {doctor.heroDescription}
            </p>

            {/* Primary CTAs */}
            <div className="gsap-hero-ctas mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-[#c85c29] px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#b55022] active:scale-[0.98]"
              >
                <Calendar className="h-4 w-4" strokeWidth={1.5} />
                <span>Book a visit</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>

              <Link
                href="/pricing"
                className="inline-flex h-11 items-center gap-2 rounded-[10px] border border-[#e2e6f0] bg-white px-5 text-sm font-medium text-[#13182b] transition-colors duration-150 hover:border-[#162044]/40 hover:bg-[#f8f9fc]"
              >
                <span>View rate list</span>
              </Link>
            </div>

            {/* Compact 2x2 credentials & OPD blocks */}
            <div className="mt-8 grid gap-4 border-t border-[#e2e6f0] pt-7 sm:grid-cols-2">
              {doctor.heroFacts.map((fact, idx) => {
                const Icon = FACT_ICONS[idx % FACT_ICONS.length];
                return (
                  <div
                    key={fact.label}
                    className="gsap-hero-fact flex items-start gap-3"
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#eaedf7] text-[#162044]">
                      <Icon className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#4e566e]">
                        {fact.label}
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-[#13182b] tabular-nums">
                        {fact.value}
                      </p>
                      {fact.subvalue && (
                        <p className="text-xs text-[#4e566e] tabular-nums">{fact.subvalue}</p>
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
              <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-[16px] border border-white/80 bg-[#eaedf7] shadow-[0_8px_24px_rgba(19,24,43,0.14)]">
                <Image
                  src={doctor.photograph}
                  alt={`${doctor.fullName} — ${doctor.qualifications}`}
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              <div className="relative z-10 -mt-10 mx-3 space-y-2 sm:mx-5">
                {locations.map((loc) => (
                  <div
                    key={loc.id}
                    className="rounded-[12px] border border-[#e2e6f0] bg-white p-4 shadow-[0_8px_24px_rgba(19,24,43,0.08)]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-display text-sm font-medium text-[#13182b]">
                          {loc.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[#4e566e]">
                          {loc.address} · {loc.landmark}
                        </p>
                      </div>
                      <a
                        href={loc.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#162044] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#24346b]"
                      >
                        <MapPin className="h-3.5 w-3.5 text-[#f0a17b]" strokeWidth={1.5} />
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

