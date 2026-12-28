import type { Metadata } from "next";
import { PageHeroBanner } from "@/components/ui/PageHeroBanner";
import { PricingSection } from "@/components/sections/PricingSection";
import {
  getClinicRegistrationData,
  getRateListData,
  getSiteData,
} from "@/lib/data/clinic-data";

export const metadata: Metadata = {
  title: "Public Rate List (English / मराठी / हिन्दी)",
  description:
    "Publicly accessible trilingual clinic rate list for principal medical services, facilities, procedures, and investigations with downloadable PDF.",
};

export default function PricingPage() {
  const rateList = getRateListData();
  const site = getSiteData();
  const clinicReg = getClinicRegistrationData();

  return (
    <>
      <PageHeroBanner
        eyebrow="PUBLIC RATE CARD"
        title="Clinic Rate List & Charges"
        subtitle="Openly published demonstration rates across principal services, facilities, procedures, and investigations in English, मराठी, and हिन्दी."
        breadcrumbLabel="Rate List"
      />

      <PricingSection
        rateList={rateList}
        site={site}
        clinicReg={clinicReg}
        isStandalonePage
      />
    </>
  );
}

