import { Quote } from "lucide-react";
import type { DoctorQuoteData } from "@/types/clinic";

export function DoctorQuote({ data }: { data: DoctorQuoteData }) {
  return (
    <section className="surface-paper-alt border-b border-[#e2e6f0]/80 py-12 sm:py-16">
      <div className="container-clinic">
        <div className="gsap-reveal mx-auto max-w-3xl text-center">
          <div className="mb-4 flex justify-center">
            <span className="eyebrow-label">{data.eyebrow}</span>
          </div>
          <div className="mx-auto mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#eaedf7] text-[#162044]">
            <Quote className="h-5 w-5" aria-hidden="true" />
          </div>
          <blockquote className="font-display text-xl leading-relaxed font-normal text-[#13182b] sm:text-[1.65rem]">
            &ldquo;{data.quote}&rdquo;
          </blockquote>
          <footer className="mt-6">
            <p className="text-sm font-semibold text-[#162044]">{data.author}</p>
            <p className="text-xs text-[#4e566e]">
              {data.qualifications} · {data.speciality}
            </p>
          </footer>
        </div>
      </div>
    </section>
  );
}

