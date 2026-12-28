"use client";

import { useState } from "react";
import Image from "next/image";
import { Building2, Eye, FileCheck2, ShieldCheck, X } from "lucide-react";
import { DemoNotice } from "@/components/ui/DemoNotice";
import type { ClinicRegistrationData, DoctorRegistrationData } from "@/types/clinic";

interface CertificatePreview {
  title: string;
  subtitle: string;
  image: string;
  regNumber: string;
}

export function CredentialsSection({
  clinicReg,
  doctorReg,
}: {
  clinicReg: ClinicRegistrationData;
  doctorReg: DoctorRegistrationData;
}) {
  const [preview, setPreview] = useState<CertificatePreview | null>(null);

  return (
    <section id="credentials" className="section-padding surface-paper-alt border-t border-[#e2e2f0]">
      <div className="container-clinic">
        <div className="gsap-reveal max-w-3xl">
          <span className="eyebrow-label">TRANSPARENCY &amp; REGISTRATION</span>
          <h2 className="font-display mt-2.5 text-3xl font-medium tracking-tight text-[#0e0a34] sm:text-[2.5rem]">
            Clinic Registration &amp; Doctor Credentials
          </h2>
          <p className="mt-2.5 text-base text-[#4e4c6c]">
            Publicly displayed clinical establishment registration details and physician medical council registration records.
          </p>
          <div className="mt-4">
            <DemoNotice text="All registration numbers and certificate specimens below are fictional DEMO DATA placeholders." />
          </div>
        </div>

        <div className="mt-9 grid gap-6 lg:grid-cols-12">
          {/* Clinic Registration Card */}
          <article className="gsap-stagger-card lg:col-span-5 flex flex-col justify-between rounded-[14px] border border-[#e2e2f0] bg-white p-6 shadow-[0_1px_2px_rgba(14,10,52,0.04)]">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#ecebfa] text-[#0f0164]">
                  <Building2 className="h-5 w-5" />
                </span>
                <span className="rounded-full bg-[#fff5ef] px-2.5 py-0.5 text-[11px] font-semibold text-[#b24c14]">
                  DEMO RECORD
                </span>
              </div>

              <h3 className="font-display mt-4 text-xl font-medium text-[#0e0a34]">
                Clinic Establishment Registration
              </h3>

              <dl className="mt-4 space-y-2.5 text-sm">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#4e4c6c]">
                    Clinic Name
                  </dt>
                  <dd className="font-semibold text-[#0e0a34]">{clinicReg.clinicName}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#4e4c6c]">
                    Registration Number (Demo)
                  </dt>
                  <dd className="font-mono font-semibold text-[#0f0164]">
                    {clinicReg.registrationNumber}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#4e4c6c]">
                    Registration Authority
                  </dt>
                  <dd className="text-[#4e4c6c]">{clinicReg.registrationAuthority}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#4e4c6c]">
                    Validity
                  </dt>
                  <dd className="text-[#4e4c6c]">
                    {clinicReg.issueDate} to {clinicReg.validThrough}
                  </dd>
                </div>
              </dl>
            </div>

            <button
              type="button"
              onClick={() =>
                setPreview({
                  title: clinicReg.certificateTitle,
                  subtitle: `${clinicReg.clinicName} · ${clinicReg.registrationAuthority}`,
                  image: clinicReg.certificateImage,
                  regNumber: clinicReg.registrationNumber,
                })
              }
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-[10px] border border-[#0f0164] bg-[#ecebfa]/60 px-4 py-2.5 text-sm font-semibold text-[#0f0164] transition-colors hover:bg-[#0f0164] hover:text-white"
            >
              <Eye className="h-4 w-4" />
              <span>View Certificate</span>
            </button>
          </article>

          {/* Doctor Qualification & Registration Cards */}
          <div className="lg:col-span-7 grid gap-6 sm:grid-cols-2">
            {doctorReg.doctors.map((doc) => (
              <article
                key={doc.id}
                className="gsap-stagger-card flex flex-col justify-between rounded-[14px] border border-[#e2e2f0] bg-white p-6 shadow-[0_1px_2px_rgba(14,10,52,0.04)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#ecebfa] text-[#0f0164]">
                      <ShieldCheck className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-[#f5f5fb] px-2.5 py-0.5 text-[11px] font-semibold text-[#4e4c6c]">
                      {doc.experience}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-xl font-medium text-[#0e0a34]">
                    {doc.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#b24c14]">{doc.role}</p>

                  <dl className="mt-4 space-y-2 text-sm">
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[#4e4c6c]">
                        Qualifications
                      </dt>
                      <dd className="font-semibold text-[#0e0a34]">{doc.qualifications}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[#4e4c6c]">
                        Speciality
                      </dt>
                      <dd className="text-[#4e4c6c]">{doc.speciality}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[#4e4c6c]">
                        Medical Council &amp; Reg. No
                      </dt>
                      <dd className="text-[#4e4c6c]">{doc.registrationCouncil}</dd>
                      <dd className="font-mono text-xs font-semibold text-[#0f0164]">
                        {doc.registrationNumber}
                      </dd>
                    </div>
                  </dl>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setPreview({
                      title: doc.certificateTitle,
                      subtitle: `${doc.name} · ${doc.qualifications}`,
                      image: doc.certificateImage,
                      regNumber: doc.registrationNumber,
                    })
                  }
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-[10px] border border-[#e2e2f0] bg-[#f7f7fc] px-4 py-2.5 text-sm font-semibold text-[#0e0a34] transition-colors hover:border-[#0f0164] hover:text-[#0f0164]"
                >
                  <FileCheck2 className="h-4 w-4" />
                  <span>Preview Credential</span>
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Document Viewing Modal */}
      {preview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0e0a34]/70 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="credential-modal-title"
          onClick={() => setPreview(null)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-[18px] border border-[#e2e2f0] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#e2e2f0] bg-[#0f0164] px-5 py-4 text-white">
              <div>
                <h3 id="credential-modal-title" className="font-display text-lg font-medium">
                  {preview.title}
                </h3>
                <p className="text-xs text-[#ecebfa]/80">
                  {preview.subtitle} · Reg: {preview.regNumber}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreview(null)}
                className="rounded-lg p-1.5 text-white/80 hover:bg-white/10 hover:text-white"
                aria-label="Close document preview"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-4 sm:p-6 bg-[#f5f5fb]">
              <div className="relative aspect-[800/580] w-full overflow-hidden rounded-[12px] border border-[#e2e2f0] bg-white">
                <Image
                  src={preview.image}
                  alt={preview.title}
                  fill
                  className="object-contain"
                />
              </div>
              <p className="mt-3 text-center text-xs text-[#4e4c6c]">
                DEMO SPECIMEN: Replace placeholder certificate graphic with verified clinic documentation.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

