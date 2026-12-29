import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { StringTuneProvider } from "@/animations/string-tune/StringTuneProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { MobileBottomDock } from "@/components/layout/MobileBottomDock";
import { PageTransition } from "@/components/layout/PageTransition";
import {
  getDoctorData,
  getLocationsData,
  getSiteData,
} from "@/lib/data/clinic-data";

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const site = getSiteData();
const doctor = getDoctorData();
const locations = getLocationsData();

export const metadata: Metadata = {
  title: {
    default: `${site.siteName} | ${doctor.speciality}`,
    template: `%s | ${site.clinicName}`,
  },
  description: site.description,
  openGraph: {
    title: `${site.siteName} — ${doctor.qualifications}`,
    description: site.description,
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: site.clinicName,
    description: site.description,
    telephone: site.contactPhone,
    email: site.email,
    medicalSpecialty: "InternalMedicine",
    address: locations.map((loc) => ({
      "@type": "PostalAddress",
      streetAddress: loc.address,
      addressLocality: "Pune",
      addressRegion: "MH",
      addressCountry: "IN",
    })),
  };

  return (
    <html
      lang="en"
      className={`${sourceSerif.variable} ${jakarta.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `if (!window.location.hash) { if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual"; window.scrollTo(0, 0); }`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-[#13182b] font-body">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <StringTuneProvider>
          <div
            className="flex min-h-full flex-col"
            data-string="progress[]"
            data-string-key="--scroll-progress"
            data-string-enter-el="top"
            data-string-enter-vp="top"
            data-string-exit-el="bottom"
            data-string-exit-vp="bottom"
          >
            <Header />
            <main className="flex-1">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
            <FloatingWhatsApp />
            <MobileBottomDock />
          </div>
        </StringTuneProvider>
      </body>
    </html>
  );
}
