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
    <article className="gsap-stagger-card flex flex-col justify-between rounded-[14px] border border-[#e2e6f0] bg-white p-6 shadow-[0_1px_2px_rgba(14,10,52,0.04)]">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4e566e]">
            <MapPin className="h-3.5 w-3.5 text-[#162044]" strokeWidth={1.5} />
            {location.label}
          </span>
          {openStatus && (
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                openStatus.isOpen
                  ? "bg-[#ecfdf3] text-[#167940]"
                  : "bg-[#f6f7fb] text-[#4e566e]"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  openStatus.isOpen ? "bg-[#167940]" : "bg-[#a8481c]"
                }`}
              />
              {openStatus.statusLabel} · {openStatus.detailLabel}
            </span>
          )}
        </div>

        <h3 className="font-display mt-3 text-2xl font-medium text-[#13182b]">
          {location.name}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#4e566e]">
          {location.address}
          <br />
          {location.landmark} · {location.cityPin}
        </p>

        <div className="mt-4 space-y-2 border-t border-[#eef0f6] pt-4 text-sm text-[#13182b]">
          <p className="flex items-start gap-2.5">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#162044]" />
            <span>
              <strong>{location.opdDaysSummary}</strong> — {location.hoursSummary} (IST)
            </span>
          </p>
          <p className="flex items-center gap-2.5">
            <Phone className="h-4 w-4 shrink-0 text-[#162044]" />
            <a
              href={`tel:${location.phone.replace(/\s+/g, "")}`}
              className="hover:text-[#162044] hover:underline"
            >
              {location.phone}
            </a>
          </p>
        </div>

        {showMap && (
          <div className="mt-4 overflow-hidden rounded-[12px] border border-[#e2e6f0]">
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
          className="inline-flex items-center justify-center gap-1.5 rounded-[10px] bg-[#162044] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#24346b] sm:text-sm"
        >
          <MapPin className="h-4 w-4 text-[#c85c29]" />
          <span>Get Directions</span>
        </a>

        <Link
          href={`/contact?location=${location.id}`}
          className="inline-flex items-center justify-center gap-1.5 rounded-[10px] bg-[#c85c29] px-4 py-2.5 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#b55022] sm:text-sm"
        >
          <Calendar className="h-4 w-4" />
          <span>Book at this Clinic</span>
        </Link>

        <button
          type="button"
          onClick={() => setShowMap((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-[10px] border border-[#e2e6f0] bg-[#f8f9fc] px-3.5 py-2.5 text-xs font-semibold text-[#13182b] hover:border-[#162044]"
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
    <section id="locations" className="section-padding bg-white border-t border-[#e2e6f0]/70">
      <div className="container-clinic">
        <div className="gsap-reveal max-w-2xl">
          <span className="eyebrow-label">Where to find us</span>
          <h2 className="font-display mt-2.5 text-3xl font-medium tracking-tight text-[#13182b] sm:text-[2.5rem]">
            Clinic locations
          </h2>
          <p className="mt-2 text-sm text-[#4e566e]">{sundayNote}</p>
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

