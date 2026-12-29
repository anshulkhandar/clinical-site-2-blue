"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calendar, FileText, HeartPulse, Home, Stethoscope } from "lucide-react";

const DOCK_ITEMS = [
  { label: "Home", href: "/", icon: Home },
  { label: "Services", href: "/services", icon: Stethoscope },
  { label: "Conditions", href: "/conditions", icon: HeartPulse },
  { label: "Rates", href: "/pricing", icon: FileText },
  { label: "Contact", href: "/contact", icon: Calendar },
] as const;

export function MobileBottomDock() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile app navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#e2e6f0] bg-white/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)] md:hidden shadow-[0_-2px_12px_rgba(19,24,43,0.06)]"
    >
      <ul className="grid grid-cols-5 px-2 py-1.5">
        {DOCK_ITEMS.map(({ label, href, icon: Icon }) => {
          const isActive =
            href === "/"
              ? pathname === "/"
              : pathname === href || pathname.startsWith(`${href}/`);

          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={isActive ? "page" : undefined}
                className="group flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-xl px-1 py-1 transition-colors active:scale-[0.97]"
              >
                <span
                  className={`flex h-7 w-12 items-center justify-center rounded-full transition-colors ${
                    isActive
                      ? "bg-[#eaedf7] text-[#162044]"
                      : "text-[#4e566e] group-hover:text-[#13182b]"
                  }`}
                >
                  <Icon className="h-[18px] w-[18px]" strokeWidth={isActive ? 2 : 1.5} />
                </span>
                <span
                  className={`text-[11px] leading-none transition-colors ${
                    isActive
                      ? "font-semibold text-[#13182b]"
                      : "font-medium text-[#4e566e]"
                  }`}
                >
                  {label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

