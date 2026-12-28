import Link from "next/link";
import { ArrowRight, Calendar, Clock, MapPin, Phone } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp/whatsapp-utils";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import type { ClinicLocation, SiteConfigData } from "@/types/clinic";

export function AppointmentCTA({
  site,
  locations,
}: {
  site: SiteConfigData;
  locations: ClinicLocation[];
}) {
  return (
    <section className="section-padding navy-band border-b border-white/10">
      <div className="container-clinic">
        <div className="gsap-reveal mx-auto max-w-3xl text-center">
          <span className="eyebrow-label eyebrow-label-light">APPOINTMENTS</span>
          <h2 className="font-display mt-3 text-3xl font-medium tracking-tight text-white sm:text-[2.75rem] sm:leading-[1.15]">
            See a physician who takes the time to listen.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#ecebfa]/85">
            Choose an in-person OPD visit in Baner or Aundh, a scheduled online video consultation, or request non-urgent home visit availability.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/book"
              className="inline-flex items-center gap-2 rounded-[10px] bg-white px-6 py-3 text-sm font-semibold text-[#0f0164] shadow-lg transition-opacity hover:opacity-95"
            >
              <Calendar className="h-4 w-4 text-[#ec7438]" />
              <span>Book Appointment</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[10px] bg-[#ec7438] px-6 py-3 text-sm font-semibold text-[#0f0164] shadow-lg transition-all hover:brightness-95"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp {site.whatsapp.display}</span>
            </a>

            <a
              href={`tel:${site.contactPhone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 rounded-[10px] border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15"
            >
              <Phone className="h-4 w-4 text-[#ec7438]" />
              <span>{site.contactPhone}</span>
            </a>
          </div>

          <div className="mt-9 grid gap-4 rounded-[14px] border border-white/15 bg-white/5 p-5 text-left text-xs text-[#ecebfa]/85 sm:grid-cols-2">
            {locations.map((loc) => (
              <div key={loc.id} className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#ec7438]" />
                <div>
                  <p className="font-semibold text-white">{loc.name}</p>
                  <p>{loc.address} · {loc.cityPin}</p>
                  <p className="mt-1 inline-flex items-center gap-1 text-[#ecebfa]/70">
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

