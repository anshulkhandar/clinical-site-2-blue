"use client";

import { useState } from "react";
import Image from "next/image";
import { Building2, Eye, FileCheck2, ShieldCheck, X } from "lucide-react";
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
    <section id="credentials" className="section-padding surface-paper-alt border-t border-[#e2e6f0]">
      <div className="container-clinic">
        <div className="gsap-reveal max-w-3xl">
          <span className="eyebrow-label">Transparency &amp; registration</span>
          <h2 className="font-display mt-2.5 text-3xl font-medium tracking-tight text-[#13182b] sm:text-[2.5rem]">
            Clinic Registration &amp; Doctor Credentials
          </h2>
          <p className="mt-2.5 text-base text-[#4e566e]">
            Publicly displayed clinical establishment registration details and physician medical council registration records.
          </p>
        </div>

        <div className="mt-9 grid gap-6 lg:grid-cols-12">
          {/* Clinic Registration Card */}
          <article className="gsap-stagger-card lg:col-span-5 flex flex-col justify-between rounded-[14px] border border-[#e2e6f0] bg-white p-6 shadow-[0_1px_2px_rgba(14,10,52,0.04)]">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#eaedf7] text-[#162044]">
                  <Building2 className="h-5 w-5" />
                </span>
                <span className="rounded-full bg-[#f6f7fb] px-2.5 py-0.5 text-xs font-medium text-[#4e566e]">
                  Establishment record
                </span>
              </div>

              <h3 className="font-display mt-4 text-xl font-medium text-[#13182b]">
                Clinic Establishment Registration
              </h3>

              <dl className="mt-4 space-y-2.5 text-sm">
                <div>
                  <dt className="text-xs font-medium text-[#4e566e]">
                    Clinic name
                  </dt>
                  <dd className="font-semibold text-[#13182b]">{clinicReg.clinicName}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#4e566e]">
                    Registration number
                  </dt>
                  <dd className="font-mono font-semibold text-[#162044]">
                    {clinicReg.registrationNumber}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#4e566e]">
                    Registration authority
                  </dt>
                  <dd className="text-[#4e566e]">{clinicReg.registrationAuthority}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#4e566e]">
                    Validity
                  </dt>
                  <dd className="text-[#4e566e]">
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
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-[10px] border border-[#162044] bg-[#eaedf7]/60 px-4 py-2.5 text-sm font-semibold text-[#162044] transition-colors hover:bg-[#162044] hover:text-white"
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
                className="gsap-stagger-card flex flex-col justify-between rounded-[14px] border border-[#e2e6f0] bg-white p-6 shadow-[0_1px_2px_rgba(14,10,52,0.04)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#eaedf7] text-[#162044]">
                      <ShieldCheck className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-[#f6f7fb] px-2.5 py-0.5 text-[11px] font-semibold text-[#4e566e]">
                      {doc.experience}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-xl font-medium text-[#13182b]">
                    {doc.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#a8481c]">{doc.role}</p>

                  <dl className="mt-4 space-y-2 text-sm">
                    <div>
                      <dt className="text-xs font-medium text-[#4e566e]">
                        Qualifications
                      </dt>
                      <dd className="font-semibold text-[#13182b]">{doc.qualifications}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#4e566e]">
                        Speciality
                      </dt>
                      <dd className="text-[#4e566e]">{doc.speciality}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#4e566e]">
                        Medical council &amp; reg. no
                      </dt>
                      <dd className="text-[#4e566e]">{doc.registrationCouncil}</dd>
                      <dd className="font-mono text-xs font-semibold text-[#162044]">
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
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-[10px] border border-[#e2e6f0] bg-[#f8f9fc] px-4 py-2.5 text-sm font-semibold text-[#13182b] transition-colors hover:border-[#162044] hover:text-[#162044]"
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#13182b]/70 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="credential-modal-title"
          onClick={() => setPreview(null)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-[18px] border border-[#e2e6f0] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#e2e6f0] bg-[#162044] px-5 py-4 text-white">
              <div>
                <h3 id="credential-modal-title" className="font-display text-lg font-medium">
                  {preview.title}
                </h3>
                <p className="text-xs text-[#eaedf7]/80">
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

            <div className="p-4 sm:p-6 bg-[#f6f7fb]">
              <div className="relative aspect-[800/580] w-full overflow-hidden rounded-[12px] border border-[#e2e6f0] bg-white">
                <Image
                  src={preview.image}
                  alt={preview.title}
                  fill
                  className="object-contain"
                />
              </div>
              <p className="mt-3 text-center text-xs text-[#4e566e]">
                Clinic establishment and medical council registration record.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

