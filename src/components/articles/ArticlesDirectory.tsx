"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";
import type { HealthArticle } from "@/types/clinic";

export function ArticlesDirectory({ articles }: { articles: HealthArticle[] }) {
  const [category, setCategory] = useState("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(articles.map((a) => a.category)))],
    [articles]
  );

  const filtered = useMemo(
    () =>
      category === "All"
        ? articles
        : articles.filter((a) => a.category === category),
    [articles, category]
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
              category === cat
                ? "border-[#162044] bg-[#162044] text-white"
                : "border-[#e2e6f0] bg-white text-[#4e566e] hover:text-[#13182b]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((art) => (
          <article
            key={art.id}
            className="flex flex-col overflow-hidden rounded-[14px] border border-[#e2e6f0] bg-white shadow-sm transition-shadow duration-200 hover:border-[#162044]/30 hover:shadow-md"
          >
            <Link href={`/articles/${art.slug}`} className="relative aspect-[16/9] block bg-[#162044]">
              <Image
                src={art.image}
                alt={art.title}
                fill
                className="object-cover"
              />
            </Link>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between text-xs text-[#4e566e]">
                  <span className="font-semibold text-[#a8481c]">{art.category}</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {art.readTime}
                  </span>
                </div>
                <h2 className="font-display mt-2 text-xl font-medium text-[#13182b] leading-snug">
                  <Link href={`/articles/${art.slug}`} className="hover:text-[#162044]">
                    {art.title}
                  </Link>
                </h2>
                <p className="mt-2 text-sm text-[#4e566e]">{art.excerpt}</p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#eef0f6] pt-3 text-xs">
                <span className="text-[#4e566e]">{art.publishedDate}</span>
                <Link
                  href={`/articles/${art.slug}`}
                  className="inline-flex items-center gap-1 font-semibold text-[#162044] hover:text-[#24346b]"
                >
                  <span>Read Article</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

