"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import {
  buildConsultationWhatsAppMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp/whatsapp-utils";
import type { ClinicLocation, ConsultationOption, SiteConfigData } from "@/types/clinic";

export function ContactClient({
  site,
  locations,
  consultations,
  receptionHoursNote,
  emergencyBanner,
  initialType,
  initialLocation,
  initialTopic,
}: {
  site: SiteConfigData;
  locations: ClinicLocation[];
  consultations: ConsultationOption[];
  receptionHoursNote: string;
  emergencyBanner: string;
  initialType?: string;
  initialLocation?: string;
  initialTopic?: string;
}) {
  const defaultType =
    consultations.find((c) => c.id === initialType)?.name ??
    consultations[0]?.name ??
    "In-Person OPD Consultation";
  const defaultLoc =
    locations.find((l) => l.id === initialLocation)?.name ??
    locations[0]?.name ??
    "";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [consultationType, setConsultationType] = useState(defaultType);
  const [location, setLocation] = useState(defaultLoc);
  const [preferredDate, setPreferredDate] = useState("");
  const [notes, setNotes] = useState(
    initialTopic ? `Consultation regarding ${initialTopic}` : ""
  );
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
      consultationType,
      location: consultationType.toLowerCase().includes("online")
        ? "Online Video Consultation"
        : location,
      preferredDate,
      notes,
    });
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="space-y-12">
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Direct Contact Channels */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-[14px] border border-[#e2e6f0] bg-white p-6 shadow-sm">
            <h2 className="font-display text-2xl font-medium text-[#13182b]">
              Direct Clinic Contact
            </h2>
            <p className="mt-1.5 text-sm text-[#4e566e]">{receptionHoursNote}</p>

            <div className="mt-5 space-y-3.5 text-sm">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-[10px] border border-[#1f9d55]/40 bg-[#f2fdf6] p-3.5 font-semibold text-[#13182b] hover:brightness-95"
              >
                <WhatsAppIcon className="h-5 w-5 text-[#167940]" />
                <div>
                  <p>WhatsApp Appointments</p>
                  <p className="text-xs font-normal text-[#4e566e]">{site.whatsapp.display}</p>
                </div>
              </a>

              <a
                href={`tel:${site.contactPhone.replace(/\s+/g, "")}`}
                className="flex items-center gap-3 rounded-[10px] border border-[#e2e6f0] bg-[#f8f9fc] p-3.5 font-semibold text-[#13182b] hover:border-[#162044]"
              >
                <Phone className="h-5 w-5 text-[#162044]" />
                <div>
                  <p>Clinic Reception Desk</p>
                  <p className="text-xs font-normal text-[#4e566e]">{site.contactPhone}</p>
                </div>
              </a>

              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-3 rounded-[10px] border border-[#e2e6f0] bg-[#f8f9fc] p-3.5 font-semibold text-[#13182b] hover:border-[#162044]"
              >
                <Mail className="h-5 w-5 text-[#162044]" />
                <div className="min-w-0">
                  <p>Email Desk</p>
                  <p className="truncate text-xs font-normal text-[#4e566e]">{site.email}</p>
                </div>
              </a>
            </div>
          </div>

          <div className="rounded-[14px] border border-[#b42318]/25 bg-[#fef2f2] p-5 text-xs leading-relaxed text-[#b42318]">
            {emergencyBanner}
          </div>
        </div>

        {/* Appointment & Enquiry Request Form */}
        <div className="lg:col-span-7 rounded-[14px] border border-[#e2e6f0] bg-white p-6 shadow-sm sm:p-8">
          <span className="eyebrow-label">Appointment &amp; enquiry</span>
          <h2 className="font-display mt-2 text-2xl font-medium text-[#13182b]">
            Request a Consultation
          </h2>
          <p className="mt-1.5 text-sm text-[#4e566e]">
            Fill in your preferred consultation type, clinic, and details below to send a prefilled WhatsApp message.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-[#4e566e]">
                  Patient full name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rohan Kulkarni"
                  className="mt-1.5 w-full rounded-[10px] border border-[#e2e6f0] bg-[#f8f9fc] px-3.5 py-2.5 text-sm text-[#13182b] focus:border-[#162044] focus:bg-white focus:outline-none"
                  required
                />
              </div>

              <div>
                <label htmlFor="contact-phone" className="block text-xs font-medium text-[#4e566e]">
                  Phone number *
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="mt-1.5 w-full rounded-[10px] border border-[#e2e6f0] bg-[#f8f9fc] px-3.5 py-2.5 text-sm text-[#13182b] focus:border-[#162044] focus:bg-white focus:outline-none"
                  required
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-type" className="block text-xs font-medium text-[#4e566e]">
                  Consultation type
                </label>
                <select
                  id="contact-type"
                  value={consultationType}
                  onChange={(e) => setConsultationType(e.target.value)}
                  className="mt-1.5 w-full rounded-[10px] border border-[#e2e6f0] bg-[#f8f9fc] px-3.5 py-2.5 text-sm text-[#13182b] focus:border-[#162044] focus:bg-white focus:outline-none"
                >
                  {consultations.map((opt) => (
                    <option key={opt.id} value={opt.name}>
                      {opt.name} ({opt.priceDisplay})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="contact-location" className="block text-xs font-medium text-[#4e566e]">
                  Preferred clinic location
                </label>
                <select
                  id="contact-location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="mt-1.5 w-full rounded-[10px] border border-[#e2e6f0] bg-[#f8f9fc] px-3.5 py-2.5 text-sm text-[#13182b] focus:border-[#162044] focus:bg-white focus:outline-none"
                >
                  {locations.map((loc) => (
                    <option key={loc.id} value={loc.name}>
                      {loc.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-date" className="block text-xs font-medium text-[#4e566e]">
                  Preferred date (optional)
                </label>
                <input
                  id="contact-date"
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="mt-1.5 w-full rounded-[10px] border border-[#e2e6f0] bg-[#f8f9fc] px-3.5 py-2.5 text-sm text-[#13182b] focus:border-[#162044] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-notes" className="block text-xs font-medium text-[#4e566e]">
                Reason / enquiry message
              </label>
              <textarea
                id="contact-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell us which consultation, condition, or clinic timing you are enquiring about..."
                className="mt-1.5 w-full rounded-[10px] border border-[#e2e6f0] bg-[#f8f9fc] px-3.5 py-2.5 text-sm text-[#13182b] focus:border-[#162044] focus:bg-white focus:outline-none"
              />
            </div>

            {error && (
              <p className="rounded-[10px] border border-[#b42318]/25 bg-[#fef2f2] px-3.5 py-2 text-xs font-medium text-[#b42318]">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-[10px] bg-[#c85c29] px-5 py-3 text-sm font-semibold text-white hover:brightness-95"
            >
              <Send className="h-4 w-4" />
              <span>Request Appointment on WhatsApp</span>
            </button>
          </form>
        </div>
      </div>

      {/* Embedded Google Maps per Location */}
      <div className="grid gap-6 lg:grid-cols-2">
        {locations.map((loc) => (
          <div
            key={loc.id}
            className="overflow-hidden rounded-[14px] border border-[#e2e6f0] bg-white shadow-sm"
          >
            <div className="p-5 border-b border-[#e2e6f0]">
              <span className="text-xs font-medium text-[#a8481c]">
                {loc.label}
              </span>
              <h3 className="font-display mt-1 text-xl font-medium text-[#13182b]">
                {loc.name}
              </h3>
              <p className="mt-1 text-sm text-[#4e566e]">
                {loc.address}, {loc.landmark}, {loc.cityPin}
              </p>
              <p className="mt-1 text-xs font-medium text-[#162044]">
                {loc.opdDaysSummary} · {loc.hoursSummary}
              </p>
              <a
                href={loc.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#162044] hover:underline"
              >
                <MapPin className="h-3.5 w-3.5 text-[#c85c29]" />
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
