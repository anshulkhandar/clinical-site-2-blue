import type { Metadata } from "next";
import { PageHeroBanner } from "@/components/ui/PageHeroBanner";
import { BookingClient } from "@/components/booking/BookingClient";
import {
  getBookingData,
  getConsultationOptions,
  getLocationsData,
  getSiteData,
} from "@/lib/data/clinic-data";

export const metadata: Metadata = {
  title: "Book Consultation",
  description: "Book an appointment via WhatsApp or clinic reception phone.",
};

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; location?: string }>;
}) {
  const params = await searchParams;
  const booking = getBookingData();
  const consultations = getConsultationOptions();
  const locations = getLocationsData();
  const site = getSiteData();

  return (
    <>
      <PageHeroBanner
        eyebrow={booking.eyebrow}
        title={booking.title}
        subtitle={booking.subtitle}
        breadcrumbLabel="Book Appointment"
      />

      <section className="section-padding bg-white">
        <div className="container-clinic">
          <BookingClient
            methods={booking.methods}
            disclaimer={booking.disclaimer}
            consultations={consultations}
            locations={locations}
            site={site}
            initialType={params.type}
            initialLocation={params.location}
          />
        </div>
      </section>
    </>
  );
}

