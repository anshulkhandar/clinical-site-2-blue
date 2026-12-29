import Link from "next/link";
import { AlertCircle, Check, Clock, MapPin } from "lucide-react";
import type { ConsultationOption } from "@/types/clinic";

export function ConsultationSection({
  options,
  doctorShortName,
}: {
  options: ConsultationOption[];
  doctorShortName: string;
}) {
  return (
    <section id="consultations" className="py-12 sm:py-14 navy-band">
      <div className="container-clinic">
        <div className="gsap-reveal mx-auto max-w-2xl text-center">
          <span className="eyebrow-label eyebrow-label-light">Consultations &amp; fees</span>
          <h2 className="font-display mt-2 text-3xl font-medium tracking-tight text-white sm:text-4xl">
            Ways to see {doctorShortName}
          </h2>
          <p className="mt-2 text-sm text-[#eaedf7]/85 sm:text-base">
            Transparent fees with no surprises — choose in-clinic, online video, or selective home visit.
          </p>
        </div>

        <div className="mt-7 grid gap-5 lg:grid-cols-3">
          {options.map((opt) => {
            const highlighted = Boolean(opt.isPopular);
            return (
              <article
                key={opt.id}
                className={`gsap-stagger-card flex flex-col justify-between rounded-[14px] border bg-white p-5 text-[#13182b] shadow-[0_8px_24px_rgba(19,24,43,0.12)] ${
                  highlighted ? "border-2 border-[#c85c29]" : "border-[#e2e6f0]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${
                        highlighted
                          ? "bg-[#c85c29] text-white"
                          : "bg-[#eaedf7] text-[#162044]"
                      }`}
                    >
                      {opt.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#4e566e]">
                      <Clock className="h-3 w-3" />
                      {opt.duration}
                    </span>
                  </div>

                  <h3 className="font-display mt-3 text-[1.25rem] font-medium leading-snug text-[#13182b]">
                    {opt.name}
                  </h3>

                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-display text-2xl font-medium text-[#162044] tabular-nums">
                      {opt.priceDisplay}
                    </span>
                    <span className="text-xs text-[#4e566e]">
                      {opt.priceAmount ? "standard consultation fee" : "varies by distance & time"}
                    </span>
                  </div>

                  <p className="mt-2 text-[13px] leading-snug text-[#4e566e]">
                    {opt.description}
                  </p>

                  <div className="mt-3 flex flex-col gap-1 rounded-[8px] bg-[#f8f9fc] px-2.5 py-2 text-[11.5px] text-[#4e566e]">
                    <p className="flex items-center gap-1.5 truncate">
                      <MapPin className="h-3 w-3 shrink-0 text-[#162044]" />
                      <span className="truncate">{opt.location}</span>
                    </p>
                    <p className="flex items-center gap-1.5 truncate">
                      <Clock className="h-3 w-3 shrink-0 text-[#162044]" />
                      <span className="truncate">{opt.operatingHours}</span>
                    </p>
                  </div>

                  <ul className="mt-3.5 space-y-1.5 text-[13px] leading-snug text-[#13182b]">
                    {opt.included.map((inc) => (
                      <li key={inc} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#167940]" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 border-t border-[#eef0f6] pt-3">
                  {opt.emergencyNote ? (
                    <p className="mb-3 flex items-center gap-1.5 text-[11px] font-medium text-[#b42318]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{opt.emergencyNote}</span>
                    </p>
                  ) : (
                    <p className="mb-3 text-[11px] text-[#4e566e]">{opt.followUpInfo}</p>
                  )}

                  <Link
                    href={`/contact?type=${opt.id}`}
                    className={`flex w-full items-center justify-center gap-2 rounded-[10px] px-4 py-2.5 text-sm font-semibold transition-colors ${
                      highlighted
                        ? "bg-[#c85c29] text-white hover:brightness-95"
                        : "bg-[#162044] text-white hover:bg-[#24346b]"
                    }`}
                  >
                    <span>{opt.ctaLabel}</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-5 text-center text-[11.5px] text-[#eaedf7]/75">
          Fees displayed are subject to confirmation at booking. For a medical emergency call <strong>108</strong> or <strong>112</strong>.
        </p>
      </div>
    </section>
  );
}
