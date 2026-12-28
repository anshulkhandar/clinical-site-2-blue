import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { StringTuneProvider } from "@/animations/string-tune/StringTuneProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import {
  getDoctorData,
  getLocationsData,
  getSiteData,
} from "@/lib/data/clinic-data";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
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
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#0e0a34] font-body">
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
            <main className="flex-1">{children}</main>
            <Footer />
            <FloatingWhatsApp />
          </div>
        </StringTuneProvider>
      </body>
    </html>
  );
}
