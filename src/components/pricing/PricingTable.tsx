import type { RateItem, SupportedLanguage } from "@/types/clinic";
import { formatINR } from "@/lib/pricing/pricing-utils";

const HEADERS: Record<SupportedLanguage, { service: string; unit: string; charge: string }> = {
  en: { service: "Service & Description", unit: "Unit", charge: "Ordinary Charge" },
  mr: { service: "सेवा आणि तपशील", unit: "एकक", charge: "सामान्य दर" },
  hi: { service: "सेवा एवं विवरण", unit: "इकाई", charge: "सामान्य शुल्क" },
};

export function PricingTable({
  items,
  language,
}: {
  items: RateItem[];
  language: SupportedLanguage;
}) {
  const h = HEADERS[language];
  const fontClass = language === "en" ? "" : "font-devanagari";

  return (
    <div className={`hidden md:block overflow-hidden rounded-[14px] border border-[#e2e2f0] bg-white shadow-[0_1px_2px_rgba(14,10,52,0.04)] ${fontClass}`}>
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-[#e2e2f0] bg-[#f7f7fc] text-xs font-semibold uppercase tracking-wider text-[#4e4c6c]">
            <th className="px-6 py-4">{h.service}</th>
            <th className="px-6 py-4 w-44">{h.unit}</th>
            <th className="px-6 py-4 w-40 text-right">{h.charge}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#e2e2f0]">
          {items.map((item) => (
            <tr key={item.id} className="transition-colors hover:bg-[#f7f7fc]/70">
              <td className="px-6 py-4 align-top">
                <p className="font-semibold text-[#0e0a34]">{item.name[language]}</p>
                <p className="mt-1 text-sm text-[#4e4c6c]">{item.description[language]}</p>
                {item.notes?.[language] && (
                  <p className="mt-1.5 inline-block rounded bg-[#fff5ef] px-2 py-0.5 text-xs font-medium text-[#b24c14]">
                    {item.notes[language]}
                  </p>
                )}
              </td>
              <td className="px-6 py-4 align-top text-sm text-[#4e4c6c]">
                {item.unit[language]}
              </td>
              <td className="px-6 py-4 align-top text-right">
                <span className="font-display text-xl font-semibold text-[#0f0164]">
                  {formatINR(item.price)}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

