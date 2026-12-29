import type { Metadata } from "next";
import { PageHeroBanner } from "@/components/ui/PageHeroBanner";
import { getDisclaimerData } from "@/lib/data/clinic-data";

export const metadata: Metadata = {
  title: "Medical Disclaimer",
  description: "Medical information disclaimer, WhatsApp enquiry notice, and emergency guidance.",
};

export default function DisclaimerPage() {
  const disclaimer = getDisclaimerData();

  return (
    <>
      <PageHeroBanner
        eyebrow="Clinical notice"
        title={disclaimer.title}
        subtitle={`Last updated: ${disclaimer.lastUpdated}`}
        breadcrumbLabel="Medical Disclaimer"
      />

      <section className="section-padding bg-white">
        <div className="container-clinic max-w-3xl space-y-6">
          <p className="rounded-[12px] border border-[#c85c29]/40 bg-[#fdf4ef] p-5 text-sm leading-relaxed text-[#13182b]">
            {disclaimer.intro}
          </p>

          {disclaimer.sections.map((sec) => (
            <div key={sec.heading} className="space-y-2">
              <h2 className="font-display text-xl font-medium text-[#13182b]">
                {sec.heading}
              </h2>
              <p className="text-sm leading-relaxed text-[#4e566e]">{sec.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

