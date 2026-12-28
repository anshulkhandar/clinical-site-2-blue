import Link from "next/link";
import { AlertCircle, Check, Clock, MapPin } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp/whatsapp-utils";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import type { ConsultationOption } from "@/types/clinic";

export function ConsultationSection({
  options,
  doctorShortName,
}: {
  options: ConsultationOption[];
  doctorShortName: string;
}) {
  return (
    <section id="consultations" className="section-padding navy-band">
      <div className="container-clinic">
        <div className="gsap-reveal mx-auto max-w-2xl text-center">
          <span className="eyebrow-label eyebrow-label-light">CONSULTATIONS &amp; FEES</span>
          <h2 className="font-display mt-3 text-3xl font-medium tracking-tight text-white sm:text-[2.5rem]">
            Ways to see {doctorShortName}
          </h2>
          <p className="mt-3 text-base text-[#ecebfa]/85">
            Transparent consultation fees with no hidden charges. Choose an in-clinic visit, a scheduled online video review, or a selective home assessment.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {options.map((opt) => {
            const highlighted = Boolean(opt.isPopular);
            return (
              <article
                key={opt.id}
                className={`gsap-stagger-card flex flex-col justify-between rounded-[14px] border bg-white p-6 text-[#0e0a34] shadow-[0_8px_24px_rgba(14,10,52,0.16)] ${
                  highlighted ? "border-2 border-[#ec7438] ring-4 ring-[#ec7438]/15" : "border-[#e2e2f0]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide ${
                        highlighted
                          ? "bg-[#ec7438] text-[#0f0164]"
                          : "bg-[#ecebfa] text-[#0f0164]"
                      }`}
                    >
                      {opt.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#4e4c6c]">
                      <Clock className="h-3.5 w-3.5" />
                      {opt.duration}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-2xl font-medium text-[#0e0a34]">
                    {opt.name}
                  </h3>

                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="font-display text-3xl font-semibold text-[#0f0164]">
                      {opt.priceDisplay}
                    </span>
                    <span className="text-xs text-[#4e4c6c]">
                      {opt.priceAmount ? "standard demo fee" : "varies by distance & time"}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#4e4c6c]">
                    {opt.description}
                  </p>

                  <div className="mt-4 space-y-1.5 rounded-[10px] bg-[#f7f7fc] p-3 text-xs text-[#4e4c6c]">
                    <p className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0f0164]" />
                      <span>{opt.location}</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0f0164]" />
                      <span>{opt.operatingHours}</span>
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm text-[#0e0a34]">
                    {opt.included.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1e7149]" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-4 border-t border-[#f1f1f9] pt-3 text-xs text-[#4e4c6c]">
                    {opt.followUpInfo}
                  </p>

                  {opt.emergencyNote && (
                    <div className="mt-3 flex items-start gap-2 rounded-[10px] border border-[#b42318]/20 bg-[#fef2f2] p-2.5 text-[11px] leading-relaxed text-[#b42318]">
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>{opt.emergencyNote}</span>
                    </div>
                  )}
                </div>

                <div className="mt-6">
                  {opt.ctaType === "whatsapp" ? (
                    <a
                      href={buildWhatsAppUrl(opt.bookingMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-[10px] border border-[#0f0164] bg-[#0f0164] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2a1c9a]"
                    >
                      <WhatsAppIcon className="h-4 w-4 text-[#25d366]" />
                      <span>{opt.ctaLabel}</span>
                    </a>
                  ) : (
                    <Link
                      href={`/book?type=${opt.id}`}
                      className={`flex w-full items-center justify-center gap-2 rounded-[10px] px-4 py-3 text-sm font-semibold transition-all ${
                        highlighted
                          ? "bg-[#ec7438] text-[#0f0164] hover:brightness-95"
                          : "bg-[#0f0164] text-white hover:bg-[#2a1c9a]"
                      }`}
                    >
                      <span>{opt.ctaLabel}</span>
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-8 text-center text-xs text-[#ecebfa]/75">
          Fees displayed are demonstration values — confirm at booking. For a medical emergency call <strong>108</strong> or <strong>112</strong>.
        </p>
      </div>
    </section>
  );
}

