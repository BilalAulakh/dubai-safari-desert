import Link from "next/link";
import { ArrowRight, Check, Clock, MessageCircle, Star } from "lucide-react";
import { Package } from "@/types";
import { createWhatsAppUrl, optimizeImageUrl } from "@/lib/utils";
import { SITE_CONFIG } from "@/lib/config/site";

// What the card shows: image, tags, title, rating, duration, summary, inclusions, price and the actions
export type PackageCardData = Pick<
  Package,
  | "id"
  | "name"
  | "slug"
  | "price"
  | "original_price"
  | "per_unit"
  | "duration"
  | "main_image"
  | "short_description"
  | "badges"
  | "rating"
  | "review_count"
> & {
  included: string[];
  /** How many more inclusions the package has beyond the ones on the card */
  moreIncluded: number;
};

const CARD_INCLUDED_COUNT = 4;

// Lines in the inclusions list that are schedule or offer details, not things you get
const NOT_AN_INCLUSION = /^(early\s+)?pickup time|availability|buy 1 get 1/i;

/** The package's own "what's included" lines, in order, without schedule/offer lines */
export function cardIncluded(pkg: Pick<Package, "highlights" | "inclusions">): string[] {
  const source = pkg.highlights && pkg.highlights.length > 0 ? pkg.highlights : pkg.inclusions || [];
  const lines = source.map((item) => (item || "").trim()).filter((item) => item && !NOT_AN_INCLUSION.test(item));
  return Array.from(new Set(lines));
}

export function toPackageCardData(pkg: Package): PackageCardData {
  const included = cardIncluded(pkg);
  return {
    id: pkg.id,
    name: pkg.name,
    slug: pkg.slug,
    price: pkg.price,
    original_price: pkg.original_price,
    per_unit: pkg.per_unit,
    duration: pkg.duration,
    main_image: pkg.main_image,
    short_description: pkg.short_description,
    badges: pkg.badges,
    rating: pkg.rating,
    review_count: pkg.review_count,
    included: included.slice(0, CARD_INCLUDED_COUNT),
    moreIncluded: Math.max(0, included.length - CARD_INCLUDED_COUNT),
  };
}

interface PackageCardProps {
  pkg: PackageCardData;
  /** Set on the first visible cards only, so they don't wait for lazy loading */
  priority?: boolean;
  /** "feature": the photo fills the card and the details sit over it (homepage lead card) */
  variant?: "standard" | "feature";
}

export default function PackageCard({ pkg, priority = false, variant = "standard" }: PackageCardProps) {
  // Only discounts at or above the site-wide threshold get a badge
  const discountPercent =
    pkg.original_price && pkg.original_price > pkg.price
      ? Math.round(((pkg.original_price - pkg.price) / pkg.original_price) * 100)
      : 0;
  const showDiscount = discountPercent >= SITE_CONFIG.promotions.discountBadgeMinPercent;
  const tags = (pkg.badges || []).filter(Boolean).slice(0, 2);
  const detailsHref = `/packages/${pkg.slug}`;
  const bookingHref = `/booking?package=${encodeURIComponent(pkg.id)}`;
  const isFeature = variant === "feature";

  const whatsappUrl = createWhatsAppUrl(
    SITE_CONFIG.contact.whatsapp,
    SITE_CONFIG.whatsappTemplates.packageInquiry(pkg.name)
  );

  const tagList =
    tags.length > 0 ? (
      <ul className="flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <li key={tag} className="rounded-full bg-white/95 px-2.5 py-1 text-[0.6875rem] font-semibold text-dune-900 shadow-sm">
            {tag}
          </li>
        ))}
      </ul>
    ) : (
      <span />
    );
  const discountBadge = showDiscount ? (
    <span className="shrink-0 rounded-full bg-amber-500 px-2.5 py-1 text-[0.6875rem] font-bold text-dune-900 shadow-sm">
      Save {discountPercent}%
    </span>
  ) : null;
  const ratingLine = pkg.rating ? (
    <span className="inline-flex items-center gap-1">
      <Star className="h-4 w-4 fill-amber-500 text-amber-500" aria-hidden="true" />
      <span className={`font-semibold ${isFeature ? "text-white" : "text-ink"}`}>{pkg.rating.toFixed(1)}</span>
      {pkg.review_count ? <span>({pkg.review_count})</span> : null}
    </span>
  ) : null;
  // Stretched link: the whole card opens the package page; the buttons sit above it
  const titleLink = (
    <Link
      href={detailsHref}
      className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-brand-500"
    >
      {pkg.name}
    </Link>
  );
  const whatsappButton = (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
        isFeature
          ? "bg-white/10 text-white ring-1 ring-white/30 hover:bg-whatsapp-700 hover:ring-whatsapp-700"
          : "bg-whatsapp-500/12 text-whatsapp-700 ring-1 ring-whatsapp-500/35 hover:bg-whatsapp-700 hover:text-white dark:text-whatsapp-500 dark:hover:text-white"
      }`}
      aria-label={`WhatsApp us about ${pkg.name}`}
      title="WhatsApp us"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
    </a>
  );

  if (isFeature) {
    return (
      <article className="group relative isolate flex h-full min-h-[36rem] w-full min-w-0 flex-col justify-end overflow-hidden rounded-2xl bg-dune-900 text-white shadow-card sm:min-h-[32rem]">
        <img
          src={optimizeImageUrl(pkg.main_image, 1200)}
          alt={pkg.name}
          width={1200}
          height={900}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-1200 ease-out-soft motion-safe:group-hover:scale-[1.04]"
        />
        {/* Shade only under the text, so the photo stays bright at the top */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-dune-950/95 via-dune-950/55 to-transparent" aria-hidden="true" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-dune-950/70 via-dune-950/20 to-transparent" aria-hidden="true" />

        <div className="absolute inset-x-5 top-5 flex items-start justify-between gap-3 sm:inset-x-7 sm:top-7">
          {tagList}
          {discountBadge}
        </div>

        <div className="p-6 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-white/80">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-amber-300" aria-hidden="true" />
              {pkg.duration}
            </span>
            {ratingLine}
          </div>
          <h3 className="mt-3 max-w-xl font-display text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] font-extrabold leading-[1.08] tracking-tight text-white">
            {titleLink}
          </h3>
          {pkg.short_description && (
            <p className="mt-3 max-w-xl text-[0.9375rem] leading-relaxed text-white/85">{pkg.short_description}</p>
          )}

          {pkg.included.length > 0 && (
            <ul className="mt-5 grid max-w-2xl gap-x-6 gap-y-2 sm:grid-cols-2">
              {pkg.included.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm leading-snug text-white/90">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" strokeWidth={2.5} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
              {pkg.moreIncluded > 0 && <li className="text-sm font-medium text-amber-300">+ {pkg.moreIncluded} more included</li>}
            </ul>
          )}

          <div className="mt-7 flex flex-wrap items-end justify-between gap-5 border-t border-white/15 pt-6">
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-[0.16em] text-white/70">
                From
                {showDiscount && <span className="ml-2 normal-case tracking-normal line-through">AED {pkg.original_price}</span>}
              </p>
              <p className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-1 font-display text-[2rem] font-extrabold leading-none lining-nums tabular-nums text-white">
                <span className="whitespace-nowrap">AED {pkg.price}</span>
                <span className="text-sm font-medium text-white/70">{pkg.per_unit || "per person"}</span>
              </p>
            </div>
            <div className="relative z-10 grid w-full grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)] items-center gap-2 sm:flex sm:w-auto sm:gap-2.5">
              {whatsappButton}
              <Link href={detailsHref} className="btn-luxury-outline min-w-0 px-2.5 sm:px-5" aria-label={`View details: ${pkg.name}`}>
                <span className="truncate">View Details</span>
              </Link>
              <Link href={bookingHref} rel="nofollow" className="btn-gold group/book min-w-0 px-2.5 sm:px-5">
                <span className="truncate">Book Now</span>
                <ArrowRight className="hidden h-4 w-4 shrink-0 transition-transform motion-safe:group-hover/book:translate-x-0.5 sm:block" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group relative flex h-full w-full min-w-0 flex-col overflow-hidden rounded-2xl bg-surface shadow-card transition-[box-shadow,transform] duration-500 ease-out-soft hover:shadow-glow-amber motion-safe:hover:-translate-y-1 dark:ring-1 dark:ring-white/10">
      {/* Image: fixed 3:2 box so nothing shifts while it loads */}
      <div className="relative aspect-[3/2] w-full overflow-hidden bg-sand-100 dark:bg-dune-900">
        <img
          src={optimizeImageUrl(pkg.main_image, 800)}
          alt={pkg.name}
          width={800}
          height={533}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-1200 ease-out-soft motion-safe:group-hover:scale-[1.06]"
        />
        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          {tagList}
          {discountBadge}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[0.8125rem] text-muted">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-brand-500 dark:text-brand-300" aria-hidden="true" />
            {pkg.duration}
          </span>
          {ratingLine}
        </div>

        <h3 className="mt-2.5 font-display text-[1.25rem] font-bold leading-snug text-ink transition-colors group-hover:text-brand-500 sm:text-[1.375rem] dark:group-hover:text-brand-300">
          {titleLink}
        </h3>

        {pkg.short_description && <p className="mt-2 text-sm leading-relaxed text-muted">{pkg.short_description}</p>}

        {pkg.included.length > 0 && (
          <ul className="mt-4 space-y-2">
            {pkg.included.map((item) => (
              <li key={item} className="flex items-start gap-2 text-[0.8125rem] leading-snug text-ink/85">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" strokeWidth={2.5} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
            {pkg.moreIncluded > 0 && (
              <li className="pl-5.5 text-[0.8125rem] font-medium text-brand-500 dark:text-brand-300">+ {pkg.moreIncluded} more included</li>
            )}
          </ul>
        )}

        <div className="mt-auto pt-5">
          <div className="flex items-end justify-between gap-3 border-t border-line pt-4">
            <div className="min-w-0 flex-1">
              <p className="text-xs text-muted">
                From
                {showDiscount && <span className="ml-1.5 line-through">AED {pkg.original_price}</span>}
              </p>
              <p className="flex flex-wrap items-baseline gap-x-1.5 font-display text-[1.5rem] font-extrabold leading-tight lining-nums tabular-nums text-brand-500 dark:text-brand-300">
                <span className="whitespace-nowrap">AED {pkg.price}</span>
                <span className="text-xs font-medium leading-snug text-muted">{pkg.per_unit || "per person"}</span>
              </p>
            </div>
            {whatsappButton}
          </div>

          <div className="relative z-10 mt-4 grid grid-cols-2 gap-2.5">
            <Link href={detailsHref} className="btn-outline btn-sm min-w-0 w-full px-2.5 sm:px-4" aria-label={`View details: ${pkg.name}`}>
              <span className="truncate">View Details</span>
            </Link>
            <Link href={bookingHref} rel="nofollow" className="btn-gold btn-sm group/book min-w-0 w-full px-2.5 sm:px-4">
              <span className="truncate">Book Now</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform motion-safe:group-hover/book:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
