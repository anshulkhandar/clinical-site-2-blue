import type { DoctorData } from "@/types/clinic";

export function TrustDetails({ doctor }: { doctor: DoctorData }) {
  return (
    <section className="navy-band-flat border-y border-white/10" aria-label="Quick clinic facts">
      <div className="container-clinic py-7 sm:py-9">
        <div className="grid grid-cols-2 gap-6 text-center md:grid-cols-4 md:divide-x md:divide-white/15">
          {doctor.quickStats.map((stat) => (
            <div key={stat.label} className="gsap-reveal px-2">
              <p className="font-display text-2xl font-semibold text-white sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-[#ecebfa]/80 sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle StringTune StringMarquee ribbon displaying verified clinical focus areas */}
      <div className="border-t border-white/10 bg-[#090044]/70 py-2.5">
        <div
          className="string-marquee-host text-xs font-medium tracking-wide text-[#ecebfa]/80"
          data-string="marquee"
          data-string-marquee-speed="34"
          data-string-marquee-gap="32px"
          data-string-marquee-pause-on-hover="true"
        >
          <div className="inline-flex items-center gap-8 pr-8">
            {doctor.areasOfExpertise.map((area) => (
              <span key={area} className="inline-flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ec7438]" aria-hidden="true" />
                <span>{area}</span>
              </span>
            ))}
            <span className="inline-flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ec7438]" aria-hidden="true" />
              <span>Reg: {doctor.registrationNumber}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

