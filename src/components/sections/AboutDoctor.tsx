import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, GraduationCap } from "lucide-react";
import type { DoctorData } from "@/types/clinic";

export function AboutDoctor({ doctor }: { doctor: DoctorData }) {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-clinic">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="gsap-reveal overflow-hidden rounded-[16px] border border-[#e2e6f0] bg-[#f6f7fb] shadow-[0_1px_3px_rgba(19,24,43,0.04)]">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={doctor.aboutPhotograph}
                  alt="Mehta Internal Medicine Clinic consultation suite"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="border-t border-[#e2e6f0] bg-white p-5">
                <p className="text-xs font-medium text-[#a8481c]">
                  Education &amp; credentials
                </p>
                <ul className="mt-3 space-y-2.5">
                  {doctor.education.map((edu) => (
                    <li key={edu.degree} className="flex items-start gap-2.5 text-sm">
                      <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[#4e566e]" strokeWidth={1.5} />
                      <div>
                        <span className="font-medium text-[#13182b]">{edu.degree}</span>
                        <span className="block text-xs text-[#4e566e] tabular-nums">
                          {edu.institution} ({edu.year})
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 gsap-reveal">
            <span className="eyebrow-label">About the physician</span>
            <h2 className="font-display mt-2 text-3xl font-medium tracking-tight text-[#13182b] sm:text-4xl sm:leading-[1.15]">
              Thorough, unhurried care for adults and families
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#4e566e]">
              {doctor.biographyParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {doctor.approachPoints.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-2.5 rounded-[10px] border border-[#e2e6f0] bg-[#f8f9fc] p-3 text-sm text-[#13182b]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#167940]" strokeWidth={1.5} />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-[10px] border border-[#e2e6f0] bg-white px-5 py-2.5 text-sm font-medium text-[#13182b] transition-colors duration-150 hover:border-[#162044]/40 hover:bg-[#f8f9fc]"
              >
                <span>Read full profile</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-[10px] bg-[#162044] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#24346b]"
              >
                <span>Book consultation</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
