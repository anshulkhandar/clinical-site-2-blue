"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calendar, X } from "lucide-react";
import type { NavItem } from "@/types/clinic";

export function MobileNavigation({
  isOpen,
  onClose,
  items,
  bookLabel,
  clinicName,
}: {
  isOpen: boolean;
  onClose: () => void;
  items: NavItem[];
  bookLabel: string;
  clinicName: string;
}) {
  const pathname = usePathname();
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      <div
        className="fixed inset-0 bg-[#13182b]/45 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#e2e6f0] px-5 py-4">
          <span className="font-display text-base font-semibold text-[#13182b]">
            {clinicName}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-[#4e566e] hover:bg-[#f6f7fb] hover:text-[#13182b]"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-4">
          <ul className="space-y-1">
            {items.map((item) => {
              const active =
                !item.href.startsWith("/#") &&
                (item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`));
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-[10px] px-3.5 py-2.5 text-sm transition-colors ${
                      active
                        ? "bg-[#eaedf7] font-semibold text-[#162044]"
                        : "font-medium text-[#13182b] hover:bg-[#f6f7fb]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="border-t border-[#e2e6f0] bg-[#f8f9fc] p-4">
          <Link
            href="/contact"
            onClick={onClose}
            className="flex w-full items-center justify-center gap-2 rounded-[10px] bg-[#c85c29] px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-95"
          >
            <Calendar className="h-4 w-4" />
            {bookLabel}
          </Link>
        </div>
      </div>
    </div>
  );
}
