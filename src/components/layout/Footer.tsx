import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import {
  getDoctorData,
  getFooterData,
  getLocationsData,
  getSiteData,
} from "@/lib/data/clinic-data";
import { buildWhatsAppUrl } from "@/lib/whatsapp/whatsapp-utils";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function Footer() {
  const site = getSiteData();
  const doctor = getDoctorData();
  const footer = getFooterData();
  const locations = getLocationsData();

  return (
    <footer className="navy-band pb-24 md:pb-12 pt-14 text-white">
      <div className="container-clinic">
        <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Doctor Info */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c85c29]/50 bg-white/10 font-display text-sm font-semibold text-white">
                {site.shortInitials}
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-display text-lg font-semibold text-white">
                  {doctor.fullName}
                </span>
                <span className="text-xs text-[#eaedf7]/75">
                  {doctor.qualifications}
                </span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#eaedf7]/80">
              {footer.description}
            </p>
          </div>

          {/* Practice Links */}
          <div>
            <h2 className="mb-4 text-xs font-medium text-[#f0a17b]">
              Practice
            </h2>
            <ul className="space-y-2.5 text-sm text-[#eaedf7]/85">
              {footer.practiceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-white hover:underline underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Locations */}
          <div>
            <h2 className="mb-4 text-xs font-medium text-[#f0a17b]">
              Contact & Clinics
            </h2>
            <div className="space-y-3 text-sm text-[#eaedf7]/85">
              <a
                href={`tel:${site.contactPhone.replace(/\s+/g, "")}`}
                className="flex items-center gap-2.5 hover:text-white"
              >
                <Phone className="h-4 w-4 text-[#c85c29] shrink-0" />
                <span>{site.contactPhone} (Reception)</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-white"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#1f9d55] shrink-0" />
                <span>{site.whatsapp.display} (WhatsApp)</span>
              </a>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-2.5 break-all hover:text-white"
              >
                <Mail className="h-4 w-4 text-[#c85c29] shrink-0" />
                <span>{site.email}</span>
              </a>
              <div className="space-y-2.5 pt-2">
                {locations.map((loc) => (
                  <div key={loc.id} className="text-xs leading-relaxed text-[#eaedf7]/80">
                    <p className="font-semibold text-white">{loc.name}</p>
                    <p>{loc.address}, {loc.cityPin}</p>
                    <a
                      href={loc.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1 text-[#c85c29] hover:underline"
                    >
                      <MapPin className="h-3 w-3" />
                      Open in Google Maps
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* OPD Hours & CTA */}
          <div>
            <h2 className="mb-4 text-xs font-medium text-[#f0a17b]">
              OPD hours (IST)
            </h2>
            <div className="space-y-3 text-xs leading-relaxed text-[#eaedf7]/85">
              {locations.map((loc) => (
                <div key={loc.id}>
                  <p className="font-semibold text-white">{loc.shortName}</p>
                  <p>{loc.opdDaysSummary}</p>
                  <p className="text-[#eaedf7]/70">{loc.hoursSummary}</p>
                </div>
              ))}
              <Link
                href="/contact"
                className="mt-3 inline-flex w-full items-center justify-center rounded-[10px] bg-white px-4 py-2.5 text-sm font-semibold text-[#162044] transition-opacity hover:opacity-95"
              >
                Book Appointment
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 text-xs text-[#eaedf7]/70 md:flex-row md:items-center">
          <div className="space-y-1">
            <p>{footer.copyright}</p>
            <p>{footer.disclaimerNote}</p>
          </div>
          <div className="flex flex-wrap items-center gap-5 shrink-0">
            {footer.legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[#eaedf7]/85 hover:text-white underline underline-offset-4"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

