import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Package } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(amount: number, currency = "AED"): string {
  const currencyLocales: Record<string, string> = {
    AED: "en-AE",
    USD: "en-US",
    EUR: "de-DE",
    GBP: "en-GB",
    SAR: "en-SA",
  };
  return new Intl.NumberFormat(currencyLocales[currency] || "en-AE", {
    style: "currency",
    currency: currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function generateBookingReference(): string {
  const year = new Date().getFullYear();
  const randomChars = Math.random().toString(36).substring(2, 7).toUpperCase();
  return `DSD-${year}-${randomChars}`;
}

/** Converts a display number like "00971569137131" to international "+971569137131". */
export function toInternationalPhone(phone: string): string {
  const digits = phone.replace(/[^0-9]/g, "").replace(/^00/, "");
  return `+${digits}`;
}

export function createWhatsAppUrl(phone: string, text: string): string {
  const cleanPhone = toInternationalPhone(phone).slice(1);
  const encodedText = encodeURIComponent(text);
  return `https://wa.me/${cleanPhone}?text=${encodedText}`;
}

/**
 * Optimizes image URLs by ensuring appropriate dimensions, WebP/AVIF format negotiation,
 * and high-efficiency compression.
 */
export function optimizeImageUrl(url: string, width = 800, quality = 80): string {
  if (!url) return "";
  if (url.includes("images.unsplash.com")) {
    const cleanUrl = url.split("?")[0];
    return `${cleanUrl}?auto=format&fit=crop&w=${width}&q=${quality}`;
  }
  return url;
}

export const PRIVATE_VEHICLE_CAPACITY = 7;

/** True when a package is sold per private 4x4 Jeep / Land Cruiser (up to 7 guests) rather than per person. */
export function isPrivateVehiclePackage(pkg: Pick<Package, "slug" | "per_unit" | "badges">): boolean {
  const perUnit = (pkg.per_unit || "").toLowerCase();
  if (/4x4|jeep|land cruiser|private\s*car/.test(perUnit)) return true;
  if (perUnit === "per person") return false;
  return /(^|-)private(-|$)/.test(pkg.slug) || (pkg.badges ?? []).some((b) => /\bprivate\b/i.test(b));
}
