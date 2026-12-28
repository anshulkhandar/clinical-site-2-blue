import type { RateItem, SupportedLanguage } from "@/types/clinic";
import { formatINR } from "@/lib/pricing/pricing-utils";

export function PricingCards({
  items,
  language,
}: {
  items: RateItem[];
  language: SupportedLanguage;
}) {
  const fontClass = language === "en" ? "" : "font-devanagari";

  return (
    <div className={`grid gap-3 md:hidden ${fontClass}`}>
      {items.map((item) => (
        <article
          key={item.id}
          className="rounded-[14px] border border-[#e2e2f0] bg-white p-4 shadow-[0_1px_2px_rgba(14,10,52,0.04)]"
        >
          <div className="flex items-start justify-between gap-3">
            <h4 className="font-semibold text-[#0e0a34] leading-snug">
              {item.name[language]}
            </h4>
            <span className="font-display text-lg font-semibold text-[#0f0164] shrink-0">
              {formatINR(item.price)}
            </span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-[#4e4c6c]">
            {item.description[language]}
          </p>
          <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs text-[#4e4c6c]">
            <span className="rounded-full bg-[#f5f5fb] px-2.5 py-0.5 font-medium">
              {item.unit[language]}
            </span>
            {item.notes?.[language] && (
              <span className="rounded bg-[#fff5ef] px-2 py-0.5 font-medium text-[#b24c14]">
                {item.notes[language]}
              </span>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

