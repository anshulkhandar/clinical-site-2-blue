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
            className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
              active
                ? "border-[#0f0164] bg-[#0f0164] text-white shadow-sm"
                : "border-[#e2e2f0] bg-white text-[#4e4c6c] hover:border-[#0f0164]/40 hover:text-[#0e0a34]"
            } ${language !== "en" ? "font-devanagari" : ""}`}
          >
            {cat.label[language]}
          </button>
        );
      })}
    </div>
  );
}

