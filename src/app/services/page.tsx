import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeroBanner } from "@/components/ui/PageHeroBanner";
import { ConsultationSection } from "@/components/sections/ConsultationSection";
import {
  getConsultationOptions,
  getDoctorData,
  getServicesData,
} from "@/lib/data/clinic-data";

export const metadata: Metadata = {
  title: "Services & Consultation Fees",
  description: "In-person OPD, online video consultation, and home visit options.",
};

export default function ServicesPage() {
  const services = getServicesData();
  const consultations = getConsultationOptions();
  const doctor = getDoctorData();

  return (
    <>
      <PageHeroBanner
        eyebrow={services.eyebrow}
        title={services.title}
        subtitle={services.subtitle}
        breadcrumbLabel="Services"
      />

      <ConsultationSection
        options={consultations}
        doctorShortName={doctor.shortName}
      />

      <section className="section-padding bg-white">
        <div className="container-clinic">
          <div className="grid gap-6 md:grid-cols-3">
            {services.policies.map((pol) => (
              <div
                key={pol.title}
                className="rounded-[14px] border border-[#e2e6f0] bg-[#f8f9fc] p-6"
              >
                <h2 className="font-display text-xl font-medium text-[#13182b]">
                  {pol.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#4e566e]">
                  {pol.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-[14px] border border-[#e2e6f0] bg-[#eaedf7]/50 p-6 sm:flex-row">
            <div>
              <h2 className="font-display text-2xl font-medium text-[#13182b]">
                Need the complete clinic rate list?
              </h2>
              <p className="mt-1 text-sm text-[#4e566e]">
                View all principal services, facilities, procedures, and investigations in English, मराठी, and हिन्दी with PDF download.
              </p>
            </div>
            <Link
              href="/pricing"
              className="inline-flex shrink-0 items-center gap-2 rounded-[10px] bg-[#162044] px-5 py-3 text-sm font-semibold text-white hover:bg-[#24346b]"
            >
              <span>Open Public Rate List</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

