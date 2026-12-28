import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, GraduationCap } from "lucide-react";
import type { DoctorData } from "@/types/clinic";

export function AboutDoctor({ doctor }: { doctor: DoctorData }) {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-clinic">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Image Column with StringTune subtle parallax on outer wrapper */}
          <div className="lg:col-span-5">
            <div
              className="string-parallax-frame"
              data-string="parallax[]"
              data-string-parallax="0.12"
            >
              <div className="gsap-reveal overflow-hidden rounded-[18px] border border-[#e2e2f0] bg-[#f5f5fb] shadow-[0_8px_24px_rgba(14,10,52,0.06)]">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={doctor.aboutPhotograph}
                    alt="Mehta Internal Medicine Clinic consultation suite"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="border-t border-[#e2e2f0] bg-white p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#b24c14]">
                    Education &amp; Credentials
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {doctor.education.map((edu) => (
                      <li key={edu.degree} className="flex items-start gap-2.5 text-sm">
                        <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[#0f0164]" />
                        <div>
                          <span className="font-semibold text-[#0e0a34]">{edu.degree}</span>
                          <span className="block text-xs text-[#4e4c6c]">
                            {edu.institution} ({edu.year})
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Biography Column */}
          <div className="lg:col-span-7 gsap-reveal">
            <span className="eyebrow-label">ABOUT THE PHYSICIAN</span>
            <h2 className="font-display mt-3 text-3xl font-medium tracking-tight text-[#0e0a34] sm:text-[2.5rem] sm:leading-[1.15]">
              Thorough, unhurried care for adults and families
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#4e4c6c]">
              {doctor.biographyParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {doctor.approachPoints.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-2.5 rounded-[10px] border border-[#e2e2f0] bg-[#f7f7fc] p-3 text-sm text-[#0e0a34]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0f0164]" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-[10px] border border-[#e2e2f0] bg-white px-5 py-2.5 text-sm font-semibold text-[#0e0a34] shadow-sm transition-colors hover:border-[#0f0164] hover:text-[#0f0164]"
              >
                <span>Read Full Profile</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/book"
                className="inline-flex items-center gap-2 rounded-[10px] bg-[#0f0164] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2a1c9a]"
              >
                <span>Book Consultation</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

