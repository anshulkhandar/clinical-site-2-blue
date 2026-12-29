import type { Metadata } from "next";
import { PageHeroBanner } from "@/components/ui/PageHeroBanner";
import { ContactClient } from "@/components/contact/ContactClient";
import {
  getConsultationOptions,
  getContactData,
  getLocationsData,
  getSiteData,
} from "@/lib/data/clinic-data";

export const metadata: Metadata = {
  title: "Contact & Appointments",
  description:
    "Book an appointment, send a WhatsApp enquiry, view clinic timings, addresses, and Google Maps.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; location?: string; topic?: string }>;
}) {
  const params = await searchParams;
  const contact = getContactData();
  const locations = getLocationsData();
  const consultations = getConsultationOptions();
  const site = getSiteData();

  return (
    <>
      <PageHeroBanner
        eyebrow={contact.eyebrow}
        title={contact.title}
        subtitle={contact.subtitle}
        breadcrumbLabel="Contact"
      />

      <section className="section-padding surface-paper-alt">
        <div className="container-clinic">
          <ContactClient
            site={site}
            locations={locations}
            consultations={consultations}
            receptionHoursNote={contact.receptionHoursNote}
            emergencyBanner={contact.emergencyBanner}
            initialType={params.type}
            initialLocation={params.location}
            initialTopic={params.topic}
          />
        </div>
      </section>
    </>
  );
}
