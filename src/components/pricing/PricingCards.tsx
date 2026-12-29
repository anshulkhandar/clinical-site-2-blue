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
          className="rounded-[14px] border border-[#e2e6f0] bg-white p-4 shadow-[0_1px_2px_rgba(14,10,52,0.04)]"
        >
          <div className="flex items-start justify-between gap-3">
            <h4 className="font-semibold text-[#13182b] leading-snug">
              {item.name[language]}
            </h4>
            <span className="font-display text-lg font-medium text-[#162044] shrink-0 tabular-nums">
              {formatINR(item.price)}
            </span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-[#4e566e]">
            {item.description[language]}
          </p>
          <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs text-[#4e566e]">
            <span className="rounded-full bg-[#f6f7fb] px-2.5 py-0.5 font-medium">
              {item.unit[language]}
            </span>
            {item.notes?.[language] && (
              <span className="rounded bg-[#fdf4ef] px-2 py-0.5 font-medium text-[#a8481c]">
                {item.notes[language]}
              </span>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

