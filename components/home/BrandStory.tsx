import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import ScrollReveal from "@/components/common/ScrollReveal";

// Same story and promises as the About page ("Our Heritage & Vision"), told in a shorter editorial layout
const PROMISES = ["Experienced Safari Drivers", "Hotel Pickup Available", "Comfortable 4x4 Vehicles", "Authentic Bedouin Camps"];

export default function BrandStory() {
  return (
    <section className="section-y overflow-hidden bg-white dark:bg-dune-950" aria-labelledby="story-heading">
      <div className="container-page grid items-center gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-20">
        {/* Photo collage: a tall main photo with a smaller one overlapping its corner */}
        <ScrollReveal>
          <div className="relative isolate pb-16 pr-10 sm:pb-20 sm:pr-16">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-sand-100 sm:aspect-[5/6]">
              <img
                src="/images/hero-desert.webp"
                alt="Dubai desert safari guide with camel"
                width={800}
                height={960}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-1200 ease-out-soft hover:scale-[1.03]"
              />
            </div>
            <div className="absolute bottom-0 right-0 w-[52%] overflow-hidden rounded-2xl border-[6px] border-white bg-sand-100 shadow-lift dark:border-dune-950">
              <img
                src="/images/activities/camel-trekking.webp"
                alt="Camel trekking across the red dunes"
                width={480}
                height={360}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>
            {/* Fine champagne frame offset behind the main photo */}
            <div
              className="pointer-events-none absolute -left-4 -top-4 -z-10 hidden h-2/3 w-2/3 rounded-2xl border border-amber-500/50 sm:block"
              aria-hidden="true"
            />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={120}>
          <div className="max-w-xl">
            <p className="kicker">Our Heritage &amp; Vision</p>
            <h2 id="story-heading" className="mt-5 font-display text-h2 font-extrabold text-ink">
              Dedicated to Genuine <span className="gold-text-gradient">Desert Adventures</span>
            </h2>
            <p className="mt-6 text-body-lg leading-relaxed text-muted">
              Dubai is internationally renowned for ultra-modern skyscrapers and architectural marvels. Yet just beyond
              the city skyline lies a mesmerizing wilderness that has inspired travelers and Bedouin nomads for centuries.
            </p>
            <p className="mt-4 text-body leading-relaxed text-muted">
              At <strong className="font-semibold text-ink">Safari Dune Tours</strong>, our vision is to provide travelers
              with an experience that honors this rich natural heritage. From thrilling drives over the Lahbab red dunes
              to traditional open-air BBQ camps and Sufi Tanoura dance performances, every element of our tours is
              carefully organized.
            </p>

            <ul className="mt-8 grid gap-x-6 gap-y-3 border-t border-line pt-7 sm:grid-cols-2">
              {PROMISES.map((p) => (
                <li key={p} className="flex items-center gap-3 text-sm font-semibold text-ink">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-500 dark:bg-white/5 dark:text-brand-300">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>

            <Link href="/about" className="link-arrow mt-8 min-h-11">
              <span>About Safari Dune Tours</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
