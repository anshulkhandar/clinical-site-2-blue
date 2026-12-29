import type { Metadata } from "next";
import { PageHeroBanner } from "@/components/ui/PageHeroBanner";
import { ArticlesDirectory } from "@/components/articles/ArticlesDirectory";
import { getArticlesData } from "@/lib/data/clinic-data";

export const metadata: Metadata = {
  title: "Health Articles",
  description: "Patient-friendly internal medicine guides on diabetes, blood pressure, thyroid, and preventive care.",
};

export default function ArticlesPage() {
  const articles = getArticlesData();

  return (
    <>
      <PageHeroBanner
        eyebrow="Patient education"
        title="Health Articles & Guides"
        subtitle="Clear, practical medical explanations written for adults and families."
        breadcrumbLabel="Health Articles"
      />

      <section className="section-padding surface-paper-alt">
        <div className="container-clinic">
          <ArticlesDirectory articles={articles} />
        </div>
      </section>
    </>
  );
}

