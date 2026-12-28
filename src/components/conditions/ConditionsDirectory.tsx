"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { ConditionIcon } from "@/components/ui/ConditionIcon";
import { buildWhatsAppUrl } from "@/lib/whatsapp/whatsapp-utils";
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
      <div className="flex flex-col gap-4 rounded-[14px] border border-[#e2e2f0] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4e4c6c]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search condition..."
            className="w-full rounded-[10px] border border-[#e2e2f0] bg-[#f7f7fc] py-2 pl-9 pr-3 text-sm text-[#0e0a34] focus:border-[#0f0164] focus:bg-white focus:outline-none"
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
                  ? "border-[#0f0164] bg-[#0f0164] text-white"
                  : "border-[#e2e2f0] bg-[#f7f7fc] text-[#4e4c6c] hover:text-[#0e0a34]"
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
            className="flex flex-col justify-between rounded-[14px] border border-[#e2e2f0] bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#ecebfa] text-[#0f0164]">
                  <ConditionIcon name={item.icon} className="h-5 w-5" />
                </span>
                <span className="text-[11px] font-medium text-[#4e4c6c]">
                  {item.category}
                </span>
              </div>
              <h2 className="text-base font-semibold text-[#0e0a34]">
                {item.name}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4e4c6c]">
                {item.shortDescription}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[#f1f1f9] pt-3 text-xs font-semibold">
              <Link
                href={`/conditions/${item.slug}`}
                className="inline-flex items-center gap-1 text-[#0f0164] hover:text-[#2a1c9a]"
              >
                <span>Learn More</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={buildWhatsAppUrl(
                  `Hello, I would like to consult Dr. Aarav Mehta regarding ${item.name}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#b24c14] hover:underline"
              >
                Consult Now
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

