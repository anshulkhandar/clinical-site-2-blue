import type { Metadata } from "next";
import { PageHeroBanner } from "@/components/ui/PageHeroBanner";
import { ContactClient } from "@/components/contact/ContactClient";
import {
  getContactData,
  getLocationsData,
  getSiteData,
} from "@/lib/data/clinic-data";

export const metadata: Metadata = {
  title: "Contact & Clinic Timings",
  description: "Clinic phone, WhatsApp booking, addresses, OPD timings, and Google Maps.",
};

export default function ContactPage() {
  const contact = getContactData();
  const locations = getLocationsData();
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
            receptionHoursNote={contact.receptionHoursNote}
            emergencyBanner={contact.emergencyBanner}
          />
        </div>
      </section>
    </>
  );
}

