import Link from "next/link";
import { ArrowRight, Calendar, Clock, MapPin } from "lucide-react";
import type { ClinicLocation, SiteConfigData } from "@/types/clinic";

export function AppointmentCTA({
  locations,
}: {
  site?: SiteConfigData;
  locations: ClinicLocation[];
}) {
  return (
    <section className="section-padding navy-band border-b border-white/10">
      <div className="container-clinic">
        <div className="gsap-reveal mx-auto max-w-3xl text-center">
          <span className="eyebrow-label eyebrow-label-light">Appointments</span>
          <h2 className="font-display mt-3 text-3xl font-medium tracking-tight text-white sm:text-[2.75rem] sm:leading-[1.15]">
            See a physician who takes the time to listen.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#eaedf7]/85">
            Choose an in-person OPD visit in Baner or Aundh, a scheduled online video consultation, or request non-urgent home visit availability.
          </p>

          <div className="mt-7 flex justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-[10px] bg-[#c85c29] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#b55022] active:scale-[0.98]"
            >
              <Calendar className="h-4 w-4" />
              <span>Book Appointment</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-9 grid gap-4 rounded-[14px] border border-white/15 bg-white/5 p-5 text-left text-xs text-[#eaedf7]/85 sm:grid-cols-2">
            {locations.map((loc) => (
              <div key={loc.id} className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#c85c29]" />
                <div>
                  <p className="font-semibold text-white">{loc.name}</p>
                  <p>{loc.address} · {loc.cityPin}</p>
                  <p className="mt-1 inline-flex items-center gap-1 text-[#eaedf7]/70">
                    <Clock className="h-3 w-3" />
                    <span>{loc.opdDaysSummary} · {loc.hoursSummary}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

