import { ScrollRevealScope } from "@/components/ui/ScrollRevealScope";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustDetails } from "@/components/sections/TrustDetails";
import { DoctorQuote } from "@/components/sections/DoctorQuote";
import { AboutDoctor } from "@/components/sections/AboutDoctor";
import { ConditionsSection } from "@/components/sections/ConditionsSection";
import { ConsultationSection } from "@/components/sections/ConsultationSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { PatientStories } from "@/components/sections/PatientStories";
import { HealthTips } from "@/components/sections/HealthTips";
import { ClinicLocations } from "@/components/sections/ClinicLocations";
import { CredentialsSection } from "@/components/sections/CredentialsSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { AppointmentCTA } from "@/components/sections/AppointmentCTA";
import {
  getClinicRegistrationData,
  getConditionsData,
  getConsultationOptions,
  getDoctorData,
  getDoctorQuoteData,
  getDoctorRegistrationData,
  getFaqsData,
  getHealthTipsData,
  getLocationsData,
  getOpeningHoursData,
  getRateListData,
  getReviewsData,
  getSiteData,
} from "@/lib/data/clinic-data";

export default function HomePage() {
  const site = getSiteData();
  const doctor = getDoctorData();
  const quote = getDoctorQuoteData();
  const conditions = getConditionsData();
  const consultations = getConsultationOptions();
  const rateList = getRateListData();
  const reviews = getReviewsData();
  const healthTips = getHealthTipsData();
  const locations = getLocationsData();
  const openingHours = getOpeningHoursData();
  const clinicReg = getClinicRegistrationData();
  const doctorReg = getDoctorRegistrationData();
  const faqs = getFaqsData();

  return (
    <ScrollRevealScope>
      {/* Section 02: Hero / Doctor Introduction */}
      <HeroSection doctor={doctor} site={site} locations={locations} />

      {/* Section 03: Credentials & Quick Facts */}
      <TrustDetails doctor={doctor} />

      {/* Section 04: Doctor's Message / Quote */}
      <DoctorQuote data={quote} />

      {/* Section 05: About the Doctor */}
      <AboutDoctor doctor={doctor} />

      {/* Section 06: Conditions Treated */}
      <ConditionsSection conditions={conditions} />

      {/* Section 07: Consultations & Fees */}
      <ConsultationSection
        options={consultations}
        doctorShortName={doctor.shortName}
      />

      {/* Section 08: Complete Public Rate List (Multilingual + PDF) */}
      <PricingSection
        rateList={rateList}
        site={site}
        clinicReg={clinicReg}
      />

      {/* Section 09: Patient Stories / Reviews */}
      <PatientStories data={reviews} />

      {/* Section 10: Health Tips / Social Video Section */}
      <HealthTips data={healthTips} />

      {/* Section 11: Clinic Locations */}
      <ClinicLocations
        locations={locations}
        openingHours={openingHours.locations}
        sundayNote={openingHours.sundayNote}
      />

      {/* Section 12: Clinic Registration & Doctor Credentials */}
      <CredentialsSection clinicReg={clinicReg} doctorReg={doctorReg} />

      {/* Section 13: FAQ Section */}
      <FAQSection faqs={faqs} site={site} />

      {/* Section 14: Final Appointment CTA */}
      <AppointmentCTA site={site} locations={locations} />
    </ScrollRevealScope>
  );
}
