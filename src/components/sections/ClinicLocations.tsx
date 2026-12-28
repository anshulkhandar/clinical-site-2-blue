"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, Clock, MapPin, Phone } from "lucide-react";
import { useOpeningHours } from "@/hooks/useOpeningHours";
import type { ClinicLocation, LocationOpeningHours } from "@/types/clinic";

function LocationCard({
  location,
  hours,
}: {
  location: ClinicLocation;
  hours?: LocationOpeningHours;
}) {
  const [showMap, setShowMap] = useState(false);
  const openStatus = useOpeningHours(
    hours ?? {
      locationId: location.id,
      locationName: location.name,
      timezone: "Asia/Kolkata",
      schedule: {},
      holidayOverrides: [],
    }
  );

  return (
    <article className="gsap-stagger-card flex flex-col justify-between rounded-[14px] border border-[#e2e2f0] bg-white p-6 shadow-[0_1px_2px_rgba(14,10,52,0.04)]">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4e4c6c]">
            <MapPin className="h-3.5 w-3.5 text-[#0f0164]" />
            {location.label}
          </span>
          {openStatus && (
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                openStatus.isOpen
                  ? "bg-[#ecfdf3] text-[#1e7149]"
                  : "bg-[#f5f5fb] text-[#4e4c6c]"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  openStatus.isOpen ? "bg-[#1e7149]" : "bg-[#b24c14]"
                }`}
              />
              {openStatus.statusLabel} · {openStatus.detailLabel}
            </span>
          )}
        </div>

        <h3 className="font-display mt-3 text-2xl font-medium text-[#0e0a34]">
          {location.name}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#4e4c6c]">
          {location.address}
          <br />
          {location.landmark} · {location.cityPin}
        </p>

        <div className="mt-4 space-y-2 border-t border-[#f1f1f9] pt-4 text-sm text-[#0e0a34]">
          <p className="flex items-start gap-2.5">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0f0164]" />
            <span>
              <strong>{location.opdDaysSummary}</strong> — {location.hoursSummary} (IST)
            </span>
          </p>
          <p className="flex items-center gap-2.5">
            <Phone className="h-4 w-4 shrink-0 text-[#0f0164]" />
            <a
              href={`tel:${location.phone.replace(/\s+/g, "")}`}
              className="hover:text-[#0f0164] hover:underline"
            >
              {location.phone}
            </a>
          </p>
        </div>

        {showMap && (
          <div className="mt-4 overflow-hidden rounded-[12px] border border-[#e2e2f0]">
            <iframe
              title={`Map for ${location.name}`}
              src={location.mapEmbedUrl}
              loading="lazy"
              className="h-52 w-full border-0"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-wrap gap-2.5">
        <a
          href={location.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-[10px] bg-[#0f0164] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#2a1c9a] sm:text-sm"
        >
          <MapPin className="h-4 w-4 text-[#ec7438]" />
          <span>Get Directions</span>
        </a>

        <Link
          href={`/book?location=${location.id}`}
          className="inline-flex items-center justify-center gap-1.5 rounded-[10px] bg-[#ec7438] px-4 py-2.5 text-xs font-semibold text-[#0f0164] transition-all hover:brightness-95 sm:text-sm"
        >
          <Calendar className="h-4 w-4" />
          <span>Book at this Clinic</span>
        </Link>

        <button
          type="button"
          onClick={() => setShowMap((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-[10px] border border-[#e2e2f0] bg-[#f7f7fc] px-3.5 py-2.5 text-xs font-semibold text-[#0e0a34] hover:border-[#0f0164]"
        >
          {showMap ? "Hide Map" : "Preview Map"}
        </button>
      </div>
    </article>
  );
}

export function ClinicLocations({
  locations,
  openingHours,
  sundayNote,
}: {
  locations: ClinicLocation[];
  openingHours: LocationOpeningHours[];
  sundayNote: string;
}) {
  return (
    <section id="locations" className="section-padding bg-white border-t border-[#e2e2f0]/70">
      <div className="container-clinic">
        <div className="gsap-reveal max-w-2xl">
          <span className="eyebrow-label">WHERE TO FIND US</span>
          <h2 className="font-display mt-2.5 text-3xl font-medium tracking-tight text-[#0e0a34] sm:text-[2.5rem]">
            Clinic locations
          </h2>
          <p className="mt-2 text-sm text-[#4e4c6c]">{sundayNote}</p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {locations.map((loc) => (
            <LocationCard
              key={loc.id}
              location={loc}
              hours={openingHours.find((h) => h.locationId === loc.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

