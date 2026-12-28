"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import {
  buildConsultationWhatsAppMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp/whatsapp-utils";
import type { ClinicLocation, SiteConfigData } from "@/types/clinic";

export function ContactClient({
  site,
  locations,
  receptionHoursNote,
  emergencyBanner,
}: {
  site: SiteConfigData;
  locations: ClinicLocation[];
  receptionHoursNote: string;
  emergencyBanner: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState(locations[0]?.name ?? "");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }
    setError("");
    const msg = buildConsultationWhatsAppMessage({
      name,
      phone,
      consultationType: "Clinic Enquiry",
      location,
      notes,
    });
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="space-y-12">
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Direct Contact Channels */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-[14px] border border-[#e2e2f0] bg-white p-6 shadow-sm">
            <h2 className="font-display text-2xl font-medium text-[#0e0a34]">
              Direct Clinic Contact
            </h2>
            <p className="mt-1.5 text-sm text-[#4e4c6c]">{receptionHoursNote}</p>

            <div className="mt-5 space-y-3.5 text-sm">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-[10px] border border-[#25d366]/40 bg-[#f2fdf6] p-3.5 font-semibold text-[#0e0a34] hover:brightness-95"
              >
                <WhatsAppIcon className="h-5 w-5 text-[#1c9f4f]" />
                <div>
                  <p>WhatsApp Appointments</p>
                  <p className="text-xs font-normal text-[#4e4c6c]">{site.whatsapp.display}</p>
                </div>
              </a>

              <a
                href={`tel:${site.contactPhone.replace(/\s+/g, "")}`}
                className="flex items-center gap-3 rounded-[10px] border border-[#e2e2f0] bg-[#f7f7fc] p-3.5 font-semibold text-[#0e0a34] hover:border-[#0f0164]"
              >
                <Phone className="h-5 w-5 text-[#0f0164]" />
                <div>
                  <p>Clinic Reception Desk (Demo)</p>
                  <p className="text-xs font-normal text-[#4e4c6c]">{site.contactPhone}</p>
                </div>
              </a>

              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-3 rounded-[10px] border border-[#e2e2f0] bg-[#f7f7fc] p-3.5 font-semibold text-[#0e0a34] hover:border-[#0f0164]"
              >
                <Mail className="h-5 w-5 text-[#0f0164]" />
                <div className="min-w-0">
                  <p>Email Desk</p>
                  <p className="truncate text-xs font-normal text-[#4e4c6c]">{site.email}</p>
                </div>
              </a>
            </div>
          </div>

          <div className="rounded-[14px] border border-[#b42318]/25 bg-[#fef2f2] p-5 text-xs leading-relaxed text-[#b42318]">
            {emergencyBanner}
          </div>
        </div>

        {/* WhatsApp Enquiry Form */}
        <div className="lg:col-span-7 rounded-[14px] border border-[#e2e2f0] bg-white p-6 shadow-sm sm:p-8">
          <span className="eyebrow-label">WHATSAPP ENQUIRY FORM</span>
          <h2 className="font-display mt-2 text-2xl font-medium text-[#0e0a34]">
            Send an Enquiry via WhatsApp
          </h2>
          <p className="mt-1.5 text-sm text-[#4e4c6c]">
            Enter your contact details and question below to generate a prefilled WhatsApp message.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-[#4e4c6c]">
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 w-full rounded-[10px] border border-[#e2e2f0] bg-[#f7f7fc] px-3.5 py-2.5 text-sm text-[#0e0a34] focus:border-[#0f0164] focus:bg-white focus:outline-none"
                  required
                />
              </div>

              <div>
                <label htmlFor="contact-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#4e4c6c]">
                  Phone Number *
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1.5 w-full rounded-[10px] border border-[#e2e2f0] bg-[#f7f7fc] px-3.5 py-2.5 text-sm text-[#0e0a34] focus:border-[#0f0164] focus:bg-white focus:outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-location" className="block text-xs font-semibold uppercase tracking-wider text-[#4e4c6c]">
                Preferred Clinic Location
              </label>
              <select
                id="contact-location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="mt-1.5 w-full rounded-[10px] border border-[#e2e2f0] bg-[#f7f7fc] px-3.5 py-2.5 text-sm text-[#0e0a34] focus:border-[#0f0164] focus:bg-white focus:outline-none"
              >
                {locations.map((loc) => (
                  <option key={loc.id} value={loc.name}>
                    {loc.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="contact-notes" className="block text-xs font-semibold uppercase tracking-wider text-[#4e4c6c]">
                Enquiry Message
              </label>
              <textarea
                id="contact-notes"
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell us which consultation or clinic timing you are enquiring about..."
                className="mt-1.5 w-full rounded-[10px] border border-[#e2e2f0] bg-[#f7f7fc] px-3.5 py-2.5 text-sm text-[#0e0a34] focus:border-[#0f0164] focus:bg-white focus:outline-none"
              />
            </div>

            {error && (
              <p className="rounded-[10px] border border-[#b42318]/25 bg-[#fef2f2] px-3.5 py-2 text-xs font-medium text-[#b42318]">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-[10px] bg-[#ec7438] px-5 py-3 text-sm font-semibold text-[#0f0164] hover:brightness-95"
            >
              <Send className="h-4 w-4" />
              <span>Send Enquiry on WhatsApp</span>
            </button>
          </form>
        </div>
      </div>

      {/* Embedded Google Maps per Location */}
      <div className="grid gap-6 lg:grid-cols-2">
        {locations.map((loc) => (
          <div
            key={loc.id}
            className="overflow-hidden rounded-[14px] border border-[#e2e2f0] bg-white shadow-sm"
          >
            <div className="p-5 border-b border-[#e2e2f0]">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#b24c14]">
                {loc.label}
              </span>
              <h3 className="font-display mt-1 text-xl font-medium text-[#0e0a34]">
                {loc.name}
              </h3>
              <p className="mt-1 text-sm text-[#4e4c6c]">
                {loc.address}, {loc.landmark}, {loc.cityPin}
              </p>
              <p className="mt-1 text-xs font-medium text-[#0f0164]">
                {loc.opdDaysSummary} · {loc.hoursSummary}
              </p>
              <a
                href={loc.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0f0164] hover:underline"
              >
                <MapPin className="h-3.5 w-3.5 text-[#ec7438]" />
                <span>Open in Google Maps</span>
              </a>
            </div>
            <iframe
              title={`Google Map - ${loc.name}`}
              src={loc.mapEmbedUrl}
              loading="lazy"
              className="h-64 w-full border-0"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

