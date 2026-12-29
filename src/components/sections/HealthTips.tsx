"use client";

import { useState } from "react";
import { CheckCircle2, ExternalLink, Play, X } from "lucide-react";
import type { HealthTip, HealthTipsData } from "@/types/clinic";

export function HealthTips({ data }: { data: HealthTipsData }) {
  const [selectedTip, setSelectedTip] = useState<HealthTip | null>(null);

  return (
    <section id="health-tips" className="section-padding bg-white">
      <div className="container-clinic">
        <div className="gsap-reveal flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow-label">Patient education</span>
            <h2 className="font-display mt-2.5 text-3xl font-medium tracking-tight text-[#13182b] sm:text-[2.5rem]">
              Health tips &amp; short explainers
            </h2>
            <p className="mt-2.5 text-base text-[#4e566e]">
              Short educational explainers by {data.handle} — practical answers to questions adult patients ask most often.
            </p>
          </div>

          <a
            href={data.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-[10px] bg-[#c85c29] px-4 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#b55022] active:scale-[0.98]"
          >
            <span>Follow {data.handle}</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        {/* Responsive horizontal scroll on mobile, 3-column grid on desktop */}
        <div className="mt-9 flex gap-5 overflow-x-auto pb-2 snap-x snap-mandatory sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-3">
          {data.tips.map((tip) => (
            <article
              key={tip.id}
              className="gsap-stagger-card min-w-[260px] snap-start flex flex-col overflow-hidden rounded-[14px] border border-[#e2e6f0] bg-white shadow-[0_1px_2px_rgba(14,10,52,0.04)] transition-shadow duration-200 hover:border-[#162044]/30 hover:shadow-[0_8px_24px_rgba(14,10,52,0.08)]"
            >
              <button
                type="button"
                onClick={() => setSelectedTip(tip)}
                className="group relative aspect-[4/5] w-full overflow-hidden bg-[#162044] text-left"
                aria-label={`Watch health tip: ${tip.title}`}
              >
                {/* Using StringTune StringLazy for deferred offscreen loading */}
                <img
                  data-string="lazy"
                  data-string-lazy={tip.thumbnail}
                  src={tip.thumbnail}
                  alt={tip.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <span className="absolute right-3 top-3 rounded-full bg-[#13182b]/75 px-2.5 py-1 text-[11px] font-semibold text-white">
                  {tip.duration}
                </span>
                <span className="absolute inset-0 flex items-center justify-center bg-[#0e152e]/15 transition-colors group-hover:bg-[#0e152e]/30">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#c85c29] text-white shadow-md transition-colors duration-150 group-hover:bg-[#b55022]">
                    <Play className="h-5 w-5 fill-current ml-0.5" />
                  </span>
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <span className="text-xs font-medium text-[#a8481c]">
                    {tip.category}
                  </span>
                  <h3 className="mt-1 text-base font-semibold text-[#13182b] leading-snug">
                    {tip.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#4e566e]">{tip.explanation}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedTip(tip)}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#162044] hover:text-[#24346b]"
                >
                  <Play className="h-3.5 w-3.5" />
                  <span>Watch Video Summary</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Modal Preview for Selected Health Tip */}
      {selectedTip && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#13182b]/65 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="tip-modal-title"
          onClick={() => setSelectedTip(null)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-[18px] border border-[#e2e6f0] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#e2e6f0] bg-[#162044] px-5 py-4 text-white">
              <div>
                <p className="text-xs font-medium text-[#f0a17b]">
                  {selectedTip.category} · {selectedTip.duration}
                </p>
                <h3 id="tip-modal-title" className="font-display text-lg font-medium">
                  {selectedTip.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTip(null)}
                className="rounded-lg p-1.5 text-white/80 hover:bg-white/10 hover:text-white"
                aria-label="Close health tip modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <p className="text-sm text-[#4e566e]">{selectedTip.explanation}</p>
              <div className="rounded-[12px] border border-[#e2e6f0] bg-[#f8f9fc] p-4">
                <p className="text-xs font-medium text-[#162044]">
                  Key clinical takeaways
                </p>
                <ul className="mt-2.5 space-y-2 text-sm text-[#13182b]">
                  {selectedTip.keyTakeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#167940]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-[11px] text-[#4e566e]">
                Educational summary only — not a substitute for an individual consultation.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

