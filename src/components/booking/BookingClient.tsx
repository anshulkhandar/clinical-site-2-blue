"use client";

import { useState } from "react";
import { Calendar, CheckCircle2, Clock, Phone, Send } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import {
  buildConsultationWhatsAppMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp/whatsapp-utils";
import type { ClinicLocation, ConsultationOption, SiteConfigData } from "@/types/clinic";

interface BookingMethod {
  id: string;
  title: string;
  badge: string;
  status: string;
  description: string;
  ctaLabel: string;
}

export function BookingClient({
  methods,
  disclaimer,
  consultations,
  locations,
  site,
  initialType,
  initialLocation,
}: {
  methods: BookingMethod[];
  disclaimer: string;
  consultations: ConsultationOption[];
  locations: ClinicLocation[];
  site: SiteConfigData;
  initialType?: string;
  initialLocation?: string;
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
  const [service, setService] = useState("General Medical Consultation");
  const [location, setLocation] = useState(defaultLoc);
  const [preferredDate, setPreferredDate] = useState("");
  const [error, setError] = useState("");
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, "");
    if (name.trim().length < 2) {
      setError("Please enter the patient's full name.");
      return;
    }
    if (cleanedPhone.length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!preferredDate) {
      setError("Please select a preferred appointment date.");
      return;
    }

    setError("");
    const msg = buildConsultationWhatsAppMessage({
      name,
      phone,
      consultationType,
      service,
      location: consultationType.toLowerCase().includes("online")
        ? "Online Video Consultation"
        : location,
      preferredDate,
    });
    setSubmittedMessage(msg);
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="space-y-12">
      {/* Three Booking Methods */}
      <div className="grid gap-6 lg:grid-cols-3">
        {methods.map((method) => {
          const isWhatsApp = method.id === "whatsapp-booking";
          const isCall = method.id === "call-clinic";
          const isComingSoon = method.status === "coming-soon";

          return (
            <article
              key={method.id}
              className={`flex flex-col justify-between rounded-[14px] border p-6 shadow-sm ${
                isWhatsApp
                  ? "border-[#25d366]/60 bg-[#f2fdf6]"
                  : isCall
                  ? "border-[#0f0164]/30 bg-[#f5f5fb]"
                  : "border-[#e2e2f0] bg-[#f7f7fc]"
              }`}
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-[10px] mb-4 bg-white border border-[#e2e2f0]">
                  {isWhatsApp ? (
                    <WhatsAppIcon className="h-5 w-5 text-[#1c9f4f]" />
                  ) : isCall ? (
                    <Phone className="h-5 w-5 text-[#0f0164]" />
                  ) : (
                    <Calendar className="h-5 w-5 text-[#4e4c6c]" />
                  )}
                </div>

                <h2 className="font-display text-2xl font-medium text-[#0e0a34]">
                  {method.title}
                </h2>
                <span
                  className={`mt-2 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wider ${
                    isWhatsApp
                      ? "bg-[#25d366] text-[#0e0a34]"
                      : isCall
                      ? "bg-[#0f0164] text-white"
                      : "bg-[#e2e2f0] text-[#4e4c6c]"
                  }`}
                >
                  {method.badge}
                </span>

                <p className="mt-3 text-sm leading-relaxed text-[#4e4c6c]">
                  {method.description}
                </p>
              </div>

              <div className="mt-6">
                {isWhatsApp && (
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-[10px] bg-[#25d366] px-4 py-2.5 text-sm font-semibold text-[#0e0a34] hover:brightness-95"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>{method.ctaLabel}</span>
                  </a>
                )}
                {isCall && (
                  <a
                    href={`tel:${site.contactPhone.replace(/\s+/g, "")}`}
                    className="flex w-full items-center justify-center gap-2 rounded-[10px] bg-[#0f0164] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#2a1c9a]"
                  >
                    <Phone className="h-4 w-4" />
                    <span>{site.contactPhone}</span>
                  </a>
                )}
                {isComingSoon && (
                  <div className="flex w-full items-center justify-center gap-2 rounded-[10px] border border-dashed border-[#c7c7db] bg-white px-4 py-2.5 text-xs font-semibold text-[#4e4c6c]">
                    <Clock className="h-4 w-4" />
                    <span>{method.ctaLabel}</span>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* WhatsApp Request Builder */}
      <div className="mx-auto max-w-3xl rounded-[18px] border border-[#e2e2f0] bg-white p-6 shadow-[0_8px_24px_rgba(14,10,52,0.06)] sm:p-8">
        <span className="eyebrow-label">WHATSAPP REQUEST BUILDER</span>
        <h2 className="font-display mt-2 text-2xl font-medium text-[#0e0a34] sm:text-3xl">
          Prepare your consultation request
        </h2>
        <p className="mt-1.5 text-sm text-[#4e4c6c]">
          Fill in your details below to open a prefilled WhatsApp message to {site.whatsapp.display}.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="book-name" className="block text-xs font-semibold uppercase tracking-wider text-[#4e4c6c]">
                Patient Full Name *
              </label>
              <input
                id="book-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rohan Kulkarni"
                className="mt-1.5 w-full rounded-[10px] border border-[#e2e2f0] bg-[#f7f7fc] px-3.5 py-2.5 text-sm text-[#0e0a34] focus:border-[#0f0164] focus:bg-white focus:outline-none"
                required
              />
            </div>

            <div>
              <label htmlFor="book-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#4e4c6c]">
                Mobile Number *
              </label>
              <input
                id="book-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="10-digit mobile number"
                className="mt-1.5 w-full rounded-[10px] border border-[#e2e2f0] bg-[#f7f7fc] px-3.5 py-2.5 text-sm text-[#0e0a34] focus:border-[#0f0164] focus:bg-white focus:outline-none"
                required
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="book-type" className="block text-xs font-semibold uppercase tracking-wider text-[#4e4c6c]">
                Consultation Type
              </label>
              <select
                id="book-type"
                value={consultationType}
                onChange={(e) => setConsultationType(e.target.value)}
                className="mt-1.5 w-full rounded-[10px] border border-[#e2e2f0] bg-[#f7f7fc] px-3.5 py-2.5 text-sm text-[#0e0a34] focus:border-[#0f0164] focus:bg-white focus:outline-none"
              >
                {consultations.map((opt) => (
                  <option key={opt.id} value={opt.name}>
                    {opt.name} ({opt.priceDisplay})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="book-location" className="block text-xs font-semibold uppercase tracking-wider text-[#4e4c6c]">
                Clinic Location
              </label>
              <select
                id="book-location"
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
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="book-service" className="block text-xs font-semibold uppercase tracking-wider text-[#4e4c6c]">
                Reason / Service
              </label>
              <input
                id="book-service"
                type="text"
                value={service}
                onChange={(e) => setService(e.target.value)}
                placeholder="e.g. Diabetes Review, Fever, Annual Check-up"
                className="mt-1.5 w-full rounded-[10px] border border-[#e2e2f0] bg-[#f7f7fc] px-3.5 py-2.5 text-sm text-[#0e0a34] focus:border-[#0f0164] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="book-date" className="block text-xs font-semibold uppercase tracking-wider text-[#4e4c6c]">
                Preferred Date *
              </label>
              <input
                id="book-date"
                type="date"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="mt-1.5 w-full rounded-[10px] border border-[#e2e2f0] bg-[#f7f7fc] px-3.5 py-2.5 text-sm text-[#0e0a34] focus:border-[#0f0164] focus:bg-white focus:outline-none"
                required
              />
            </div>
          </div>

          {error && (
            <p className="rounded-[10px] border border-[#b42318]/25 bg-[#fef2f2] px-3.5 py-2 text-xs font-medium text-[#b42318]">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-[10px] bg-[#ec7438] px-5 py-3 text-sm font-semibold text-[#0f0164] shadow-sm transition-all hover:brightness-95"
          >
            <Send className="h-4 w-4" />
            <span>Request Appointment via WhatsApp</span>
          </button>

          <p className="text-xs text-[#4e4c6c]">{disclaimer}</p>
        </form>

        {submittedMessage && (
          <div className="mt-5 rounded-[12px] border border-[#1e7149]/30 bg-[#ecfdf3] p-4 text-xs text-[#0e0a34]">
            <p className="flex items-center gap-1.5 font-semibold text-[#1e7149]">
              <CheckCircle2 className="h-4 w-4" />
              WhatsApp message prepared (pending clinic confirmation):
            </p>
            <pre className="mt-2 whitespace-pre-wrap font-sans text-xs text-[#4e4c6c]">
              {submittedMessage}
            </pre>
            <a
              href={buildWhatsAppUrl(submittedMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 font-semibold text-[#0f0164] underline"
            >
              Open WhatsApp again if blocked by popup blocker
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

