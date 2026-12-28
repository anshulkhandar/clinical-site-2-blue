import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Award, Building2, Calendar, CheckCircle2, GraduationCap } from "lucide-react";
import { PageHeroBanner } from "@/components/ui/PageHeroBanner";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { CredentialsSection } from "@/components/sections/CredentialsSection";
import {
  getClinicRegistrationData,
  getDoctorData,
  getDoctorRegistrationData,
} from "@/lib/data/clinic-data";

export const metadata: Metadata = {
  title: "About the Doctor",
  description: "Qualifications, training, hospital associations, and clinical philosophy.",
};

export default function AboutPage() {
  const doctor = getDoctorData();
  const clinicReg = getClinicRegistrationData();
  const doctorReg = getDoctorRegistrationData();

  return (
    <>
      <PageHeroBanner
        eyebrow="DOCTOR PROFILE"
        title={doctor.fullName}
        subtitle={`${doctor.qualifications} · ${doctor.speciality}`}
        breadcrumbLabel="About"
      />

      <section className="section-padding bg-white">
        <div className="container-clinic">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-5">
              <div className="relative aspect-[4/4.6] overflow-hidden rounded-[18px] border border-[#e2e2f0] bg-[#f5f5fb] shadow-sm">
                <Image
                  src={doctor.photograph}
                  alt={doctor.fullName}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="rounded-[14px] border border-[#e2e2f0] bg-[#f7f7fc] p-5 space-y-3 text-sm">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#b24c14]">
                  Registration &amp; Experience (Demo)
                </p>
                <p>
                  <strong className="text-[#0e0a34]">Experience:</strong>{" "}
                  <span className="text-[#4e4c6c]">{doctor.experienceYears}</span>
                </p>
                <p>
                  <strong className="text-[#0e0a34]">Medical Council:</strong>{" "}
                  <span className="text-[#4e4c6c]">{doctor.medicalCouncil}</span>
                </p>
                <p>
                  <strong className="text-[#0e0a34]">Reg. Number:</strong>{" "}
                  <span className="font-mono font-semibold text-[#0f0164]">
                    {doctor.registrationNumber}
                  </span>
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-7">
              <DemoNotice text="Fictional doctor profile for template demonstration. Replace doctor.json before live use." />

              <div>
                <h2 className="font-display text-3xl font-medium text-[#0e0a34]">
                  Clinical Biography &amp; Approach
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-[#4e4c6c]">
                  {doctor.biographyParagraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-[14px] border border-[#e2e2f0] bg-white p-5">
                  <div className="flex items-center gap-2 text-[#0f0164] font-semibold">
                    <GraduationCap className="h-5 w-5" />
                    <h3>Medical Education</h3>
                  </div>
                  <ul className="mt-3 space-y-3 text-sm">
                    {doctor.education.map((e) => (
                      <li key={e.degree}>
                        <p className="font-semibold text-[#0e0a34]">{e.degree}</p>
                        <p className="text-xs text-[#4e4c6c]">
                          {e.institution} · {e.year}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[14px] border border-[#e2e2f0] bg-white p-5">
                  <div className="flex items-center gap-2 text-[#0f0164] font-semibold">
                    <Award className="h-5 w-5" />
                    <h3>Clinical Training</h3>
                  </div>
                  <ul className="mt-3 space-y-2.5 text-sm text-[#4e4c6c]">
                    {doctor.training.map((t) => (
                      <li key={t} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1e7149]" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-[14px] border border-[#e2e2f0] bg-[#f7f7fc] p-5">
                <div className="flex items-center gap-2 text-[#0f0164] font-semibold">
                  <Building2 className="h-5 w-5" />
                  <h3>Practice &amp; Hospital Associations</h3>
                </div>
                <ul className="mt-3 space-y-2 text-sm text-[#4e4c6c]">
                  {doctor.hospitalAssociations.map((h) => (
                    <li key={h}>• {h}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/book"
                  className="inline-flex items-center gap-2 rounded-[10px] bg-[#ec7438] px-5 py-3 text-sm font-semibold text-[#0f0164] hover:brightness-95"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Book a Consultation</span>
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 rounded-[10px] border border-[#e2e2f0] bg-white px-5 py-3 text-sm font-semibold text-[#0e0a34] hover:border-[#0f0164]"
                >
                  <span>View Public Rate List</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CredentialsSection clinicReg={clinicReg} doctorReg={doctorReg} />
    </>
  );
}

