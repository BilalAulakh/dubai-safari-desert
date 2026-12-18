import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config/site";
import { formatPrice } from "@/lib/utils";
import { warnIfStartingPriceDrifts } from "@/lib/data/pricing";

// Responsive sunset dunes hero image: uncropped 768w frame on mobile, full srcset on tablets/desktops.
export const HERO_IMAGE = "/images/hero-sunset-dunes.webp";
export const HERO_IMAGE_MOBILE = "/images/hero-sunset-dunes-768.webp";
export const HERO_SRCSET =
  "/images/hero-sunset-dunes-768.webp 768w, /images/hero-sunset-dunes-1280.webp 1280w, /images/hero-sunset-dunes.webp 1672w";
export const HERO_SIZES = "100vw";

interface HeroSectionProps {
  // From getStartingPrice(): the cheapest active package. Never pass a literal.
  startingPrice: number | null;
}

export default async function HeroSection({ startingPrice }: HeroSectionProps) {
  // Dev-only: warns if the price we're about to render isn't the cheapest active package
  await warnIfStartingPriceDrifts(startingPrice, "HeroSection");

  return (
    <section className="on-dark relative isolate flex flex-col overflow-hidden bg-dune-900 text-white md:min-h-[100svh]">
      {/* Mobile: clean 4:3 showcase at the top so the entire 4x4 stays unobstructed under the sky.
          Tablet/Desktop: full-bleed LCP background with light scroll parallax (skipped for reduced motion). */}
      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden sm:aspect-[16/10] md:hero-parallax md:absolute md:inset-0 md:-z-10 md:aspect-auto">
        <picture className="absolute inset-0">
          <source media="(max-width: 767px)" srcSet={HERO_IMAGE_MOBILE} />
          <img
            src={HERO_IMAGE}
            srcSet={HERO_SRCSET}
            sizes={HERO_SIZES}
            alt="White 4x4 Land Cruiser dune bashing across golden Dubai desert dunes at sunset"
            width={1672}
            height={940}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[72%_center] md:object-center"
          />
        </picture>
        {/* Mobile-only top scrim for the transparent white navbar & bottom feather into the navy copy band */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-dune-950/65 to-transparent md:hidden"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-dune-900 to-transparent md:hidden"
          aria-hidden="true"
        />
      </div>

      {/* Phones: copy & CTAs sit cleanly below the photo on midnight navy.
          Larger screens: copy & CTAs sit at the bottom-left over the bright desert image. */}
      <div className="container-page relative flex flex-1 flex-col justify-center pb-10 pt-4 sm:pb-12 md:justify-end md:pb-14 md:pt-32 lg:pb-16">
        <div className="max-w-3xl md:[text-shadow:0_2px_18px_rgb(14_13_31/0.55)]">
          <p className="animate-hero-fade-up kicker text-[0.6875rem] text-amber-300 opacity-0 before:hidden sm:text-xs">{SITE_CONFIG.tagline}</p>

          <h1 className="animate-hero-fade-up mt-3 font-display text-[clamp(2rem,1.45rem+3vw,4.25rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-white opacity-0 [animation-delay:90ms] sm:mt-5">
            Dubai Desert Safari
            {startingPrice !== null && (
              <span className="mt-1.5 block text-[0.52em] font-bold leading-tight tracking-[-0.02em] text-amber-300 sm:mt-2">
                from {formatPrice(startingPrice)}
              </span>
            )}
          </h1>

          <p className="animate-hero-fade-up mt-3 max-w-lg text-[0.9375rem] leading-relaxed text-white/85 opacity-0 [animation-delay:180ms] sm:mt-4 sm:text-base">
            {SITE_CONFIG.description}
          </p>
        </div>

        <div className="animate-hero-fade-up mt-6 flex flex-col gap-2.5 opacity-0 [animation-delay:260ms] sm:flex-row sm:gap-3 md:mt-8">
          <Link href="/packages" className="btn-gold group w-full px-6 py-3 sm:w-auto" id="hero-book-now-cta">
            <span>Explore Experiences</span>
            <ArrowRight className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
          <Link
            href="/booking"
            className="btn-luxury-outline w-full px-6 py-3 sm:w-auto"
            id="hero-booking-cta"
          >
            Book Your Safari
          </Link>
        </div>

        {/* Scroll cue in the bottom-right corner */}
        <div className="animate-hero-fade-up mt-12 hidden justify-end opacity-0 [animation-delay:340ms] sm:mt-16 md:flex">
          <a
            href="#featured-experiences"
            className="flex shrink-0 flex-col items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70 transition-colors hover:text-white"
          >
            Scroll
            <ChevronDown className="animate-scroll-bounce h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
