"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { animateCarouselSlide } from "@/animations/gsap/carousel";
import { DemoNotice } from "@/components/ui/DemoNotice";
import type { ReviewsData } from "@/types/clinic";

export function PatientStories({ data }: { data: ReviewsData }) {
  const [index, setIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const total = data.reviews.length;

  const move = (dir: 1 | -1) => {
    setIndex((prev) => (prev + dir + total) % total);
    if (trackRef.current) animateCarouselSlide(trackRef.current, dir);
  };

  // Show 3 cards on desktop starting at current index (wrapping cleanly)
  const visibleReviews = [0, 1, 2].map((offset) => data.reviews[(index + offset) % total]);

  return (
    <section id="reviews" className="section-padding navy-band overflow-hidden">
      <div className="container-clinic">
        <div className="gsap-reveal flex flex-col items-center text-center">
          <span className="eyebrow-label eyebrow-label-light">PATIENT STORIES · SAMPLE</span>
          <h2 className="font-display mt-3 text-3xl font-medium tracking-tight text-white sm:text-[2.5rem]">
            What Patients Appreciate
          </h2>
          <div className="mt-3">
            <DemoNotice
              label="SAMPLE"
              text="Fictional demonstration reviews — do not represent live verified patient testimonials."
              tone="dark"
            />
          </div>
        </div>

        <div
          className="relative mt-10"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const delta = e.changedTouches[0].clientX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(delta) > 45) {
              move(delta < 0 ? 1 : -1);
            }
          }}
        >
          <div
            ref={trackRef}
            className="grid gap-5 md:grid-cols-3"
          >
            {visibleReviews.map((rev, idx) => (
              <article
                key={`${rev.id}-${idx}`}
                className={`flex flex-col justify-between rounded-[14px] border border-[#e2e2f0] bg-white p-6 text-[#0e0a34] shadow-[0_8px_24px_rgba(14,10,52,0.16)] ${
                  idx > 0 ? "hidden md:flex" : "flex"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ecebfa] font-display text-sm font-semibold text-[#0f0164]">
                        {rev.initials}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[#0e0a34]">
                          {rev.patientName}
                        </p>
                        <p className="text-[11px] font-medium text-[#b24c14]">
                          {rev.source}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-1 text-[#ec7438]" aria-label={`${rev.rating} out of 5 stars`}>
                    {Array.from({ length: rev.rating }).map((_, starIdx) => (
                      <Star key={starIdx} className="h-4 w-4 fill-current" />
                    ))}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#4e4c6c]">
                    &ldquo;{rev.text}&rdquo;
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#f1f1f9] pt-3 text-xs text-[#4e4c6c]">
                  <span>{rev.date}</span>
                  <span>
                    {index + 1} / {total}
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-7 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => move(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white text-[#0f0164] shadow-sm transition-transform hover:scale-105"
              aria-label="Previous patient story"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#e2e2f0] bg-white px-4 py-2 text-xs font-semibold text-[#0e0a34]">
              <Star className="h-3.5 w-3.5 fill-[#ec7438] text-[#ec7438]" />
              <span>{data.summaryRating}</span>
              <span className="text-[#4e4c6c]">· {total} Sample Stories</span>
            </div>

            <button
              type="button"
              onClick={() => move(1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white text-[#0f0164] shadow-sm transition-transform hover:scale-105"
              aria-label="Next patient story"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

