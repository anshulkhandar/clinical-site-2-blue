"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Calendar, ChevronDown, Phone } from "lucide-react";
import { animateAccordionContent } from "@/animations/gsap/accordion";
import { buildWhatsAppUrl } from "@/lib/whatsapp/whatsapp-utils";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import type { FaqItem, SiteConfigData } from "@/types/clinic";

export function FAQSection({
  faqs,
  site,
}: {
  faqs: FaqItem[];
  site: SiteConfigData;
}) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);
  const contentRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const toggle = (id: string) => {
    const prevId = openId;
    const nextId = prevId === id ? null : id;

    if (prevId && contentRefs.current[prevId]) {
      animateAccordionContent(contentRefs.current[prevId]!, false);
    }
    if (nextId && contentRefs.current[nextId]) {
      animateAccordionContent(contentRefs.current[nextId]!, true);
    }

    setOpenId(nextId);
  };

  return (
    <section id="faqs" className="section-padding surface-paper-alt border-t border-[#e2e2f0]/70">
      <div className="container-clinic">
        <div className="gsap-reveal mx-auto max-w-2xl text-center">
          <span className="eyebrow-label">PATIENT GUIDE</span>
          <h2 className="font-display mt-2.5 text-3xl font-medium tracking-tight text-[#0e0a34] sm:text-[2.5rem]">
            Frequently Asked Questions
          </h2>
          <p className="mt-2.5 text-base text-[#4e4c6c]">
            Answers about appointments, OPD timings, consultation fees, online reviews, and clinic policies.
          </p>
        </div>

        <div className="mx-auto mt-9 max-w-3xl rounded-[24px] border border-[#e2e2f0] bg-white p-4 shadow-[0_1px_2px_rgba(14,10,52,0.04)] sm:p-8">
          <div className="divide-y divide-[#e2e2f0]">
            {faqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id} className="py-3.5 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    onClick={() => toggle(faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    className="flex w-full items-center justify-between gap-4 py-1.5 text-left text-base font-semibold text-[#0e0a34] transition-colors hover:text-[#0f0164]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#4e4c6c] transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#0f0164]" : ""
                      }`}
                    />
                  </button>
                  <div
                    id={`faq-panel-${faq.id}`}
                    ref={(el) => {
                      contentRefs.current[faq.id] = el;
                    }}
                    className="overflow-hidden"
                    style={{
                      height: isOpen ? "auto" : "0px",
                      opacity: isOpen ? 1 : 0,
                    }}
                  >
                    <p className="pb-2 pt-2 text-sm leading-relaxed text-[#4e4c6c]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`tel:${site.contactPhone.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-2 rounded-[10px] border border-[#e2e2f0] bg-white px-5 py-2.5 text-sm font-semibold text-[#0e0a34] hover:border-[#0f0164]"
          >
            <Phone className="h-4 w-4 text-[#0f0164]" />
            <span>Call Us</span>
          </a>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-[10px] border border-[#e2e2f0] bg-white px-5 py-2.5 text-sm font-semibold text-[#1c9f4f] hover:border-[#25d366]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>
          <Link
            href="/book"
            className="inline-flex items-center gap-2 rounded-[10px] bg-[#ec7438] px-5 py-2.5 text-sm font-semibold text-[#0f0164] hover:brightness-95"
          >
            <Calendar className="h-4 w-4" />
            <span>Book Appointment</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

