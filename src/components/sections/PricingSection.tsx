"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { LanguageSwitcher } from "@/components/pricing/LanguageSwitcher";
import { PricingTabs } from "@/components/pricing/PricingTabs";
import { PricingTable } from "@/components/pricing/PricingTable";
import { PricingCards } from "@/components/pricing/PricingCards";
import { RateCardPDF } from "@/components/pricing/RateCardPDF";
import type { ClinicRegistrationData, RateCategory, RateListData, SiteConfigData } from "@/types/clinic";

const SECTION_COPY = {
  en: {
    eyebrow: "TRANSPARENT CHARGES",
    title: "Public Clinic Rate List",
    subtitle:
      "Ordinary standard charges for principal medical services, clinic facilities, procedures, and investigations.",
    updated: "Last updated:",
    fullPageLink: "Open dedicated rate list page",
  },
  mr: {
    eyebrow: "पारदर्शक शुल्क माहिती",
    title: "सार्वजनिक क्लिनिक दर पत्रक",
    subtitle:
      "प्रमुख वैद्यकीय सेवा, क्लिनिक सुविधा, प्रक्रिया आणि निदान चाचण्यांचे सामान्य व पारदर्शक दर.",
    updated: "अद्ययावत दिनांक:",
    fullPageLink: "स्वतंत्र दर पत्रक पृष्ठ पहा",
  },
  hi: {
    eyebrow: "पारदर्शी शुल्क विवरण",
    title: "सार्वजनिक क्लिनिक दर सूची",
    subtitle:
      "प्रमुख चिकित्सा सेवाओं, क्लिनिक सुविधाओं, प्रक्रियाओं और जांचों के मानक एवं पारदर्शी शुल्क।",
    updated: "अंतिम अद्यतन:",
    fullPageLink: "समर्पित दर सूची पृष्ठ खोलें",
  },
};

export function PricingSection({
  rateList,
  site,
  clinicReg,
  isStandalonePage = false,
}: {
  rateList: RateListData;
  site: SiteConfigData;
  clinicReg: ClinicRegistrationData;
  isStandalonePage?: boolean;
}) {
  const { language, setLanguage } = useLanguage("en");
  const [activeCategory, setActiveCategory] = useState<RateCategory["id"]>(
    rateList.categories[0]?.id ?? "services"
  );

  const currentCat =
    rateList.categories.find((c) => c.id === activeCategory) ?? rateList.categories[0];
  const copy = SECTION_COPY[language];
  const fontClass = language === "en" ? "" : "font-devanagari";

  return (
    <section
      id="rate-list"
      className={`section-padding bg-white ${fontClass}`}
    >
      <div className="container-clinic">
        <div className="gsap-reveal flex flex-col justify-between gap-6 border-b border-[#e2e2f0] pb-7 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow-label">{copy.eyebrow}</span>
            <h2 className="font-display mt-2.5 text-3xl font-medium tracking-tight text-[#0e0a34] sm:text-[2.5rem]">
              {copy.title}
            </h2>
            <p className="mt-2.5 text-base text-[#4e4c6c]">{copy.subtitle}</p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              {rateList.demoMode && (
                <DemoNotice text="Sample demonstration rates — replace with clinic-verified schedule." />
              )}
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4e4c6c]">
                <CalendarDays className="h-3.5 w-3.5 text-[#0f0164]" />
                {copy.updated} <strong className="text-[#0e0a34]">{rateList.lastUpdated}</strong>
              </span>
            </div>
          </div>

          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-end">
            <LanguageSwitcher
              language={language}
              onChange={setLanguage}
              labels={rateList.languageLabels}
            />
            <RateCardPDF
              rateList={rateList}
              site={site}
              clinicReg={clinicReg}
              language={language}
            />
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <PricingTabs
            categories={rateList.categories}
            activeId={currentCat.id}
            onSelect={setActiveCategory}
            language={language}
          />
          {!isStandalonePage && (
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0f0164] hover:text-[#2a1c9a] sm:text-sm"
            >
              <span>{copy.fullPageLink}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>

        <div className="mt-6">
          <PricingTable items={currentCat.items} language={language} />
          <PricingCards items={currentCat.items} language={language} />
        </div>
      </div>
    </section>
  );
}

