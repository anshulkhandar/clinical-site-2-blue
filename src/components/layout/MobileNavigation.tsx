"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calendar, Phone, X } from "lucide-react";
import type { NavItem } from "@/types/clinic";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { buildWhatsAppUrl } from "@/lib/whatsapp/whatsapp-utils";

export function MobileNavigation({
  isOpen,
  onClose,
  items,
  bookLabel,
  whatsappLabel,
  phone,
  clinicName,
}: {
  isOpen: boolean;
  onClose: () => void;
  items: NavItem[];
  bookLabel: string;
  whatsappLabel: string;
  phone: string;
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
        className="fixed inset-0 bg-[#0e0a34]/45 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#e2e2f0] px-5 py-4">
          <span className="font-display text-base font-semibold text-[#0e0a34]">
            {clinicName}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-[#4e4c6c] hover:bg-[#f5f5fb] hover:text-[#0e0a34]"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-4">
          <ul className="space-y-1">
            <li>
              <Link
                href="/"
                onClick={onClose}
                className={`block rounded-[10px] px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  pathname === "/"
                    ? "bg-[#ecebfa] text-[#0f0164]"
                    : "text-[#0e0a34] hover:bg-[#f5f5fb]"
                }`}
              >
                Home
              </Link>
            </li>
            {items.map((item) => {
              const active = !item.href.startsWith("/#") && pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={`block rounded-[10px] px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? "bg-[#ecebfa] text-[#0f0164]"
                        : "text-[#0e0a34] hover:bg-[#f5f5fb]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="space-y-2.5 border-t border-[#e2e2f0] bg-[#f7f7fc] p-4">
          <Link
            href="/book"
            onClick={onClose}
            className="flex w-full items-center justify-center gap-2 rounded-[10px] bg-[#ec7438] px-4 py-2.5 text-sm font-semibold text-[#0f0164] transition-opacity hover:opacity-95"
          >
            <Calendar className="h-4 w-4" />
            {bookLabel}
          </Link>
          <div className="grid grid-cols-2 gap-2">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 rounded-[10px] border border-[#e2e2f0] bg-white px-3 py-2 text-xs font-semibold text-[#1c9f4f]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              {whatsappLabel}
            </a>
            <a
              href={`tel:${phone.replace(/\s+/g, "")}`}
              className="flex items-center justify-center gap-1.5 rounded-[10px] border border-[#e2e2f0] bg-white px-3 py-2 text-xs font-semibold text-[#0e0a34]"
            >
              <Phone className="h-3.5 w-3.5" />
              Call Desk
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

