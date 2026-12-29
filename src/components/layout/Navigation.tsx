"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/types/clinic";

export function Navigation({ items }: { items: NavItem[] }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
      {items.map((item) => {
        const isHash = item.href.startsWith("/#");
        const isActive =
          !isHash &&
          (item.href === "/"
            ? pathname === "/"
            : pathname === item.href || pathname.startsWith(`${item.href}/`));

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={`relative py-1.5 text-[13.5px] transition-colors whitespace-nowrap ${
              isActive
                ? "font-semibold text-[#13182b]"
                : "font-medium text-[#4e566e] hover:text-[#162044]"
            }`}
          >
            {item.label}
            {isActive && (
              <span
                className="absolute inset-x-0 -bottom-0.5 h-[2.5px] rounded-full bg-[#c85c29]"
                aria-hidden="true"
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
