"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/types/clinic";

export function Navigation({ items }: { items: NavItem[] }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5">
      {items.map((item) => {
        const isHash = item.href.startsWith("/#");
        const isActive = !isHash && (pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href)));

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`relative py-1 text-[13.5px] font-medium transition-colors whitespace-nowrap ${
              isActive
                ? "text-[#0e0a34]"
                : "text-[#4e4c6c] hover:text-[#0f0164]"
            }`}
          >
            {item.label}
            {isActive && (
              <span
                className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#ec7438]"
                aria-hidden="true"
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}

