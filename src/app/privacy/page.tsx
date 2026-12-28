import type { Metadata } from "next";
import { PageHeroBanner } from "@/components/ui/PageHeroBanner";
import { getPrivacyData } from "@/lib/data/clinic-data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy and responsible data-handling notice for the clinic template.",
};

export default function PrivacyPage() {
  const privacy = getPrivacyData();

  return (
    <>
      <PageHeroBanner
        eyebrow="LEGAL & PRIVACY"
        title={privacy.title}
        subtitle={`Last updated: ${privacy.lastUpdated}`}
        breadcrumbLabel="Privacy Policy"
      />

      <section className="section-padding bg-white">
        <div className="container-clinic max-w-3xl space-y-6">
          <p className="rounded-[12px] border border-[#e2e2f0] bg-[#f7f7fc] p-5 text-sm leading-relaxed text-[#4e4c6c]">
            {privacy.intro}
          </p>

          {privacy.sections.map((sec) => (
            <div key={sec.heading} className="space-y-2">
              <h2 className="font-display text-xl font-medium text-[#0e0a34]">
                {sec.heading}
              </h2>
              <p className="text-sm leading-relaxed text-[#4e4c6c]">{sec.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

