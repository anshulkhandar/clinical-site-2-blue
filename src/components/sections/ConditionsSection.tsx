"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { ConditionIcon } from "@/components/ui/ConditionIcon";
import type { ConditionItem } from "@/types/clinic";

export function ConditionsSection({ conditions }: { conditions: ConditionItem[] }) {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? conditions : conditions.slice(0, 8);

  return (
    <section id="conditions" className="section-padding surface-paper-alt">
      <div className="container-clinic">
        <div className="gsap-reveal mx-auto max-w-2xl text-center">
          <span className="eyebrow-label">Clinical expertise</span>
          <h2 className="font-display mt-2 text-3xl font-medium tracking-tight text-[#13182b] sm:text-4xl">
            Conditions treated
          </h2>
          <p className="mt-3 text-base text-[#4e566e]">
            Evidence-based diagnosis and steady outpatient follow-up for common acute illnesses and long-term adult medical conditions.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((item, idx) => (
            <article
              key={item.id}
              className={`${idx < 8 ? "gsap-stagger-card " : ""}flex flex-col justify-between rounded-[14px] border border-[#e2e6f0] bg-white p-5 shadow-[0_1px_2px_rgba(19,24,43,0.04)] transition-shadow duration-200 hover:border-[#162044]/30 hover:shadow-[0_10px_28px_rgba(19,24,43,0.08)]`}
            >
              <div>
                <div className="mb-3.5 flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#eaedf7] text-[#162044]">
                    <ConditionIcon name={item.icon} className="h-5 w-5" />
                  </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#4e566e]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#c85c29]" aria-hidden="true" />
                    {item.category}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-[#13182b]">
                  {item.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4e566e]">
                  {item.shortDescription}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#eef0f6] pt-3 text-xs font-semibold">
                <Link
                  href={`/conditions/${item.slug}`}
                  className="inline-flex items-center gap-1 text-[#162044] hover:text-[#24346b]"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={`/contact?topic=${encodeURIComponent(item.name)}`}
                  className="text-[#a8481c] hover:underline"
                >
                  Consult Now
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {!showAll && conditions.length > 8 && (
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="inline-flex items-center gap-2 rounded-[10px] border border-[#e2e6f0] bg-white px-5 py-2.5 text-sm font-semibold text-[#13182b] shadow-sm transition-colors hover:border-[#162044]"
            >
              <span>Show all {conditions.length} conditions here</span>
              <ChevronDown className="h-4 w-4" />
            </button>
          )}
          <Link
            href="/conditions"
            className="inline-flex items-center gap-2 rounded-[10px] bg-[#162044] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#24346b]"
          >
            <span>Explore full conditions directory</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

