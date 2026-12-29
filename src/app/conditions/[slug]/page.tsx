import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowLeft, Calendar, CheckCircle2 } from "lucide-react";
import { PageHeroBanner } from "@/components/ui/PageHeroBanner";
import { getConditionBySlug, getConditionsData } from "@/lib/data/clinic-data";

export async function generateStaticParams() {
  return getConditionsData().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getConditionBySlug(slug);
  if (!item) return { title: "Condition Not Found" };
  return {
    title: item.name,
    description: item.shortDescription,
  };
}

export default async function ConditionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const condition = getConditionBySlug(slug);
  if (!condition) notFound();

  return (
    <>
      <PageHeroBanner
        eyebrow={condition.category}
        title={condition.name}
        subtitle={condition.shortDescription}
        breadcrumbLabel={condition.name}
      />

      <section className="section-padding bg-white">
        <div className="container-clinic max-w-4xl">
          <Link
            href="/conditions"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#162044] hover:underline mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to all conditions</span>
          </Link>

          <div className="space-y-8">
            <div className="rounded-[14px] border border-[#e2e6f0] bg-[#f8f9fc] p-6">
              <h2 className="font-display text-2xl font-medium text-[#13182b]">
                Overview
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-[#4e566e]">
                {condition.introduction}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#4e566e]">
                {condition.commonInfo}
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-[14px] border border-[#e2e6f0] bg-white p-6">
                <h2 className="font-display text-xl font-medium text-[#13182b]">
                  Common Symptoms &amp; Signs
                </h2>
                <ul className="mt-3 space-y-2.5 text-sm text-[#4e566e]">
                  {condition.symptoms.map((sym) => (
                    <li key={sym} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#162044]" />
                      <span>{sym}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[14px] border border-[#e2e6f0] bg-white p-6">
                <h2 className="font-display text-xl font-medium text-[#13182b]">
                  Related Clinic Services
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-[#4e566e]">
                  {condition.relatedServices.map((svc) => (
                    <li key={svc} className="rounded-[8px] bg-[#f6f7fb] px-3 py-2 font-medium text-[#13182b]">
                      {svc}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-[14px] border border-[#e2e6f0] bg-white p-6">
                <h2 className="font-display text-xl font-medium text-[#13182b]">
                  Diagnosis &amp; Consultation
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4e566e]">
                  {condition.diagnosisInfo}
                </p>
              </div>

              <div className="rounded-[14px] border border-[#e2e6f0] bg-white p-6">
                <h2 className="font-display text-xl font-medium text-[#13182b]">
                  Care &amp; Ongoing Management
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4e566e]">
                  {condition.managementInfo}
                </p>
              </div>
            </div>

            {/* Book Consultation CTA */}
            <div className="navy-band rounded-[18px] p-6 sm:p-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-2xl font-medium text-white">
                  Discuss {condition.name} with Dr. Aarav Mehta
                </h2>
                <p className="mt-1 text-sm text-[#eaedf7]/85">
                  Bring previous reports or medication lists for a thorough clinical review.
                </p>
              </div>
              <div className="shrink-0">
                <Link
                  href={`/contact?type=${condition.relatedConsultationId}&topic=${encodeURIComponent(condition.name)}`}
                  className="inline-flex items-center gap-2 rounded-[10px] bg-[#c85c29] px-5 py-2.5 text-sm font-semibold text-white hover:brightness-95"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Book Consultation</span>
                </Link>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-[12px] border border-[#e2e6f0] bg-[#f8f9fc] p-4 text-xs leading-relaxed text-[#4e566e]">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#a8481c]" />
              <p>
                Medical Information Disclaimer: This guide is for general patient education and does not constitute a diagnosis or treatment prescription. Always consult a qualified physician for personal medical care. For emergencies, call 108 / 112.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

