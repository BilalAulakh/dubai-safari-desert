import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config/site";
import { formatPrice } from "@/lib/utils";
import { warnIfStartingPriceDrifts } from "@/lib/data/pricing";

// Responsive sunset dunes hero image: portrait crop on mobile, landscape srcset on tablets/desktops.
export const HERO_IMAGE = "/images/hero-sunset-dunes.webp";
export const HERO_IMAGE_MOBILE = "/images/hero-sunset-dunes-mobile.webp";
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
    <section className="on-dark relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-dune-900 text-white">
      {/* Photo: full bleed, no fade (it is the LCP image). Light parallax while scrolling; skipped for reduced motion. */}
      <div className="hero-parallax absolute inset-0 -z-10">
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
            className="h-full w-full object-cover object-[62%_center] md:object-center"
          />
        </picture>
      </div>
      {/* Whisper-light readability scrim only behind mobile top copy; desktop stays bright & open */}
      <div
        className="absolute inset-x-0 top-0 -z-10 h-1/2 bg-gradient-to-b from-dune-950/40 via-dune-950/15 to-transparent md:hidden"
        aria-hidden="true"
      />

      {/* Phones: copy sits right under the header, photo shows below. Larger screens: copy at the bottom-left. */}
      <div className="container-page flex flex-1 flex-col justify-start pb-10 pt-28 sm:pb-14 md:justify-end md:pt-32 lg:pb-16">
        <div className="max-w-3xl [text-shadow:0_2px_18px_rgb(14_13_31/0.55)]">
          <p className="animate-hero-fade-up kicker text-[0.6875rem] text-amber-300 opacity-0 before:hidden sm:text-xs">{SITE_CONFIG.tagline}</p>

          <h1 className="animate-hero-fade-up mt-5 font-display text-[clamp(2.25rem,1.45rem+3vw,4.25rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-white opacity-0 [animation-delay:90ms]">
            Dubai Desert Safari
            {startingPrice !== null && (
              <span className="mt-2 block text-[0.5em] font-bold leading-tight tracking-[-0.02em] text-amber-300">
                from {formatPrice(startingPrice)}
              </span>
            )}
          </h1>

          <p className="animate-hero-fade-up mt-5 max-w-lg text-[0.9375rem] leading-relaxed text-white/85 opacity-0 [animation-delay:180ms] sm:text-base">
            {SITE_CONFIG.description}
          </p>

          <div className="animate-hero-fade-up mt-8 flex flex-col gap-3 opacity-0 [animation-delay:260ms] sm:flex-row">
            <Link href="/packages" className="btn-gold group px-6 py-3" id="hero-book-now-cta">
              <span>Explore Experiences</span>
              <ArrowRight className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
            <Link href="/booking" className="btn-luxury-outline px-6 py-3" id="hero-booking-cta">
              Book Your Safari
            </Link>
          </div>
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
