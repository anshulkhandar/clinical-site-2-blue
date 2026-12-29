"use client";

import type { RateCategory, SupportedLanguage } from "@/types/clinic";

export function PricingTabs({
  categories,
  activeId,
  onSelect,
  language,
}: {
  categories: RateCategory[];
  activeId: string;
  onSelect: (id: RateCategory["id"]) => void;
  language: SupportedLanguage;
}) {
  return (
    <div
      className="flex flex-wrap gap-2"
      role="tablist"
      aria-label="Rate list categories"
    >
      {categories.map((cat) => {
        const active = cat.id === activeId;
        return (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onSelect(cat.id)}
            className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors duration-150 sm:text-sm ${
              active
                ? "border-[#162044] bg-[#162044] text-white shadow-sm"
                : "border-[#e2e6f0] bg-white text-[#4e566e] hover:border-[#162044]/40 hover:text-[#13182b]"
            } ${language !== "en" ? "font-devanagari" : ""}`}
          >
            {cat.label[language]}
          </button>
        );
      })}
    </div>
  );
}

