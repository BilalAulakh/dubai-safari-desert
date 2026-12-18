"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { BookingPackageSummary } from "@/types";
import { createWhatsAppUrl } from "@/lib/utils";
import { SITE_CONFIG } from "@/lib/config/site";

interface StickyBookingBarProps {
  pkg: BookingPackageSummary;
}

export default function StickyBookingBar({ pkg }: StickyBookingBarProps) {
  const whatsappUrl = createWhatsAppUrl(
    SITE_CONFIG.contact.whatsapp,
    SITE_CONFIG.whatsappTemplates.packageInquiry(pkg.name)
  );

  // Tablet only: desktop has the sticky calculator beside the content and phones have the
  // site-wide bottom bar, so showing it there would cover the page or stack two bars
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 hidden border-t border-line bg-white/95 px-4 py-3 shadow-[0_-12px_30px_-18px_rgba(23,18,13,0.45)] backdrop-blur-md dark:bg-dune-950/95 sm:block lg:hidden">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-ink">{pkg.name}</p>
          <p className="text-xs text-muted">
            From <span className="font-heading text-lg font-extrabold text-brand-600 dark:text-brand-300">AED {pkg.price}</span>{" "}
            {pkg.per_unit || "per person"}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp btn-sm">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <Link href={`/booking?package=${encodeURIComponent(pkg.id)}`} rel="nofollow" className="btn-gold btn-sm" id="sticky-book-now-cta">
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
}
