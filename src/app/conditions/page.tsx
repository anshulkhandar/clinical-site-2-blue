import type { Metadata } from "next";
import { PageHeroBanner } from "@/components/ui/PageHeroBanner";
import { ConditionsDirectory } from "@/components/conditions/ConditionsDirectory";
import { getConditionsData } from "@/lib/data/clinic-data";

export const metadata: Metadata = {
  title: "Conditions Treated",
  description: "Adult medical conditions evaluated and managed in Internal Medicine.",
};

export default function ConditionsPage() {
  const conditions = getConditionsData();

  return (
    <>
      <PageHeroBanner
        eyebrow="INTERNAL MEDICINE SCOPE"
        title="Conditions Treated"
        subtitle="Browse 20+ adult acute and chronic medical conditions evaluated at Mehta Internal Medicine Clinic (Demo)."
        breadcrumbLabel="Conditions"
      />

      <section className="section-padding surface-paper-alt">
        <div className="container-clinic">
          <ConditionsDirectory conditions={conditions} />
        </div>
      </section>
    </>
  );
}

