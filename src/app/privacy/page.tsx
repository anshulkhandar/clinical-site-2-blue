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
        eyebrow="Legal & privacy"
        title={privacy.title}
        subtitle={`Last updated: ${privacy.lastUpdated}`}
        breadcrumbLabel="Privacy Policy"
      />

      <section className="section-padding bg-white">
        <div className="container-clinic max-w-3xl space-y-6">
          <p className="rounded-[12px] border border-[#e2e6f0] bg-[#f8f9fc] p-5 text-sm leading-relaxed text-[#4e566e]">
            {privacy.intro}
          </p>

          {privacy.sections.map((sec) => (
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

