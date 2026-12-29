"use client";

import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { generateRateCardPDF } from "@/lib/pricing/generate-pdf";
import type { ClinicRegistrationData, RateListData, SiteConfigData, SupportedLanguage } from "@/types/clinic";

const BTN_LABELS: Record<SupportedLanguage, string> = {
  en: "Download Rate Card PDF",
  mr: "दर पत्रक PDF डाउनलोड करा",
  hi: "दर सूची PDF डाउनलोड करें",
};

export function RateCardPDF({
  rateList,
  site,
  clinicReg,
  language,
}: {
  rateList: RateListData;
  site: SiteConfigData;
  clinicReg: ClinicRegistrationData;
  language: SupportedLanguage;
}) {
  const [generating, setGenerating] = useState(false);

  const handleDownload = async () => {
    try {
      setGenerating(true);
      await generateRateCardPDF({ rateList, site, clinicReg, language });
    } finally {
      setGenerating(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={generating}
      className={`inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#c85c29] px-4 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#b55022] active:scale-[0.98] disabled:opacity-70 ${
        language !== "en" ? "font-devanagari" : ""
      }`}
    >
      {generating ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Download className="h-4 w-4" />
      )}
      <span>{BTN_LABELS[language]}</span>
    </button>
  );
}

