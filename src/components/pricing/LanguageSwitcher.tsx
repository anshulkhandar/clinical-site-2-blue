"use client";

import type { SupportedLanguage } from "@/types/clinic";

export function LanguageSwitcher({
  language,
  onChange,
  labels,
}: {
  language: SupportedLanguage;
  onChange: (lang: SupportedLanguage) => void;
  labels: Record<SupportedLanguage, string>;
}) {
  const langs: SupportedLanguage[] = ["en", "mr", "hi"];

  return (
    <div
      className="inline-flex rounded-[10px] border border-[#e2e6f0] bg-[#f8f9fc] p-1"
      role="group"
      aria-label="Rate list language selector"
    >
      {langs.map((code) => {
        const active = language === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => onChange(code)}
            aria-pressed={active}
            className={`rounded-[8px] px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 sm:text-sm ${
              active
                ? "bg-[#162044] text-white shadow-sm"
                : "text-[#4e566e] hover:text-[#13182b]"
            } ${code !== "en" ? "font-devanagari" : ""}`}
          >
            {labels[code]}
          </button>
        );
      })}
    </div>
  );
}

