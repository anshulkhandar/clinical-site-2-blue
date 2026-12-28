"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { ConditionIcon } from "@/components/ui/ConditionIcon";
import { buildWhatsAppUrl } from "@/lib/whatsapp/whatsapp-utils";
import type { ConditionItem } from "@/types/clinic";

export function ConditionsSection({ conditions }: { conditions: ConditionItem[] }) {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? conditions : conditions.slice(0, 8);

  return (
    <section id="conditions" className="section-padding surface-paper-alt">
      <div className="container-clinic">
        <div className="gsap-reveal mx-auto max-w-2xl text-center">
          <span className="eyebrow-label">CLINICAL EXPERTISE</span>
          <h2 className="font-display mt-3 text-3xl font-medium tracking-tight text-[#0e0a34] sm:text-[2.5rem]">
            Conditions treated
          </h2>
          <p className="mt-3 text-base text-[#4e4c6c]">
            Evidence-based diagnosis and steady outpatient follow-up for common acute illnesses and long-term adult medical conditions.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((item) => (
            <article
              key={item.id}
              className="gsap-stagger-card flex flex-col justify-between rounded-[14px] border border-[#e2e2f0] bg-white p-5 shadow-[0_1px_2px_rgba(14,10,52,0.04)] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(14,10,52,0.08)]"
            >
              <div>
                <div className="mb-3.5 flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#ecebfa] text-[#0f0164]">
                    <ConditionIcon name={item.icon} className="h-5 w-5" />
                  </span>
                  <span className="text-[11px] font-medium text-[#4e4c6c]">
                    {item.category}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-[#0e0a34]">
                  {item.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4e4c6c]">
                  {item.shortDescription}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#f1f1f9] pt-3 text-xs font-semibold">
                <Link
                  href={`/conditions/${item.slug}`}
                  className="inline-flex items-center gap-1 text-[#0f0164] hover:text-[#2a1c9a]"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    `Hello, I would like to consult Dr. Aarav Mehta regarding ${item.name}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#b24c14] hover:underline"
                >
                  Consult Now
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {!showAll && conditions.length > 8 && (
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="inline-flex items-center gap-2 rounded-[10px] border border-[#e2e2f0] bg-white px-5 py-2.5 text-sm font-semibold text-[#0e0a34] shadow-sm transition-colors hover:border-[#0f0164]"
            >
              <span>Show all {conditions.length} conditions here</span>
              <ChevronDown className="h-4 w-4" />
            </button>
          )}
          <Link
            href="/conditions"
            className="inline-flex items-center gap-2 rounded-[10px] bg-[#0f0164] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2a1c9a]"
          >
            <span>Explore full conditions directory</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

