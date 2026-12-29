"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { ConditionIcon } from "@/components/ui/ConditionIcon";
import type { ConditionItem } from "@/types/clinic";

export function ConditionsDirectory({ conditions }: { conditions: ConditionItem[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(conditions.map((c) => c.category)))],
    [conditions]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return conditions.filter((c) => {
      const matchCat = category === "All" || c.category === category;
      const matchQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.shortDescription.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [conditions, query, category]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 rounded-[14px] border border-[#e2e6f0] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4e566e]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search condition..."
            className="w-full rounded-[10px] border border-[#e2e6f0] bg-[#f8f9fc] py-2 pl-9 pr-3 text-sm text-[#13182b] focus:border-[#162044] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                category === cat
                  ? "border-[#162044] bg-[#162044] text-white"
                  : "border-[#e2e6f0] bg-[#f8f9fc] text-[#4e566e] hover:text-[#13182b]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between rounded-[14px] border border-[#e2e6f0] bg-white p-5 shadow-sm transition-shadow duration-200 hover:border-[#162044]/30 hover:shadow-md"
          >
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#eaedf7] text-[#162044]">
                  <ConditionIcon name={item.icon} className="h-5 w-5" />
                </span>
                <span className="text-[11px] font-medium text-[#4e566e]">
                  {item.category}
                </span>
              </div>
              <h2 className="text-base font-semibold text-[#13182b]">
                {item.name}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4e566e]">
                {item.shortDescription}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[#eef0f6] pt-3 text-xs font-semibold">
              <Link
                href={`/conditions/${item.slug}`}
                className="inline-flex items-center gap-1 text-[#162044] hover:text-[#24346b]"
              >
                <span>Learn More</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href={`/contact?topic=${encodeURIComponent(item.name)}`}
                className="text-[#a8481c] hover:underline"
              >
                Consult Now
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

