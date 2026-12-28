import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, CheckCircle2, Clock } from "lucide-react";
import { PageHeroBanner } from "@/components/ui/PageHeroBanner";
import { getArticleBySlug, getArticlesData } from "@/lib/data/clinic-data";

export async function generateStaticParams() {
  return getArticlesData().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  return (
    <>
      <PageHeroBanner
        eyebrow={article.category}
        title={article.title}
        subtitle={article.excerpt}
        breadcrumbLabel="Article"
      />

      <article className="section-padding bg-white">
        <div className="container-clinic max-w-3xl">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/articles"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f0164] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>All health articles</span>
            </Link>
            <div className="flex items-center gap-4 text-xs text-[#4e4c6c]">
              <span>Published: {article.publishedDate}</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {article.readTime}
              </span>
            </div>
          </div>

          <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-[16px] border border-[#e2e2f0]">
            <Image
              src={article.image}
              alt={article.title}
              fill
              className="object-cover"
            />
          </div>

          <div className="space-y-7">
            {article.sections.map((sec) => (
              <section key={sec.heading}>
                <h2 className="font-display text-2xl font-medium text-[#0e0a34]">
                  {sec.heading}
                </h2>
                <p className="mt-2.5 text-base leading-relaxed text-[#4e4c6c]">
                  {sec.body}
                </p>
              </section>
            ))}

            <div className="rounded-[14px] border border-[#e2e2f0] bg-[#f7f7fc] p-6">
              <h2 className="font-display text-xl font-medium text-[#0e0a34]">
                Key Takeaways
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-[#0e0a34]">
                {article.keyTakeaways.map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1e7149]" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-[14px] border border-[#e2e2f0] bg-[#ecebfa]/60 p-6">
              <div>
                <p className="font-display text-lg font-medium text-[#0e0a34]">
                  Have questions about your own health reports?
                </p>
                <p className="text-xs text-[#4e4c6c]">
                  Educational article only — schedule a personal physician consultation for individual advice.
                </p>
              </div>
              <Link
                href="/book"
                className="inline-flex items-center gap-2 rounded-[10px] bg-[#ec7438] px-4 py-2.5 text-sm font-semibold text-[#0f0164]"
              >
                <Calendar className="h-4 w-4" />
                <span>Book Appointment</span>
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}

