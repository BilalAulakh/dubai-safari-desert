import Link from "next/link";
import { MessageCircle, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config/site";
import { createWhatsAppUrl } from "@/lib/utils";
import ScrollReveal from "@/components/common/ScrollReveal";

// Closing call to action over a full-width desert photo; the shade covers only the side with the copy
export default function CTASection() {
  const whatsappUrl = createWhatsAppUrl(
    SITE_CONFIG.contact.whatsapp,
    "Hello Safari Dune, I would like to book a desert safari tour."
  );

  return (
    <section className="on-dark relative isolate overflow-hidden bg-dune-900 text-white" aria-labelledby="cta-heading">
      {/* Mobile: full 3:2 photo cleanly shown above the copy so the 4x4 isn't cropped or covered.
          Desktop/tablet: full-bleed background banner with left readability gradient. */}
      <div className="relative aspect-[3/2] w-full overflow-hidden md:absolute md:inset-0 md:-z-10 md:aspect-auto">
        <img
          src="/images/cta-desert-adventure.webp"
          alt="4x4 Land Cruiser drifting across golden Dubai desert dunes"
          width={1024}
          height={682}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center md:object-[70%_center]"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-dune-900 to-transparent md:hidden"
          aria-hidden="true"
        />
      </div>
      <div className="hidden md:block absolute inset-0 -z-10 bg-gradient-to-r from-dune-950/75 via-dune-950/35 to-transparent" aria-hidden="true" />

      <div className="container-page pb-14 pt-6 sm:pb-16 md:py-24 lg:py-28">
        <ScrollReveal>
          <div className="max-w-2xl">
            <p className="kicker text-[0.6875rem] text-amber-300 sm:text-xs">No Advance Payment</p>
            <h2 id="cta-heading" className="mt-4 font-display text-[clamp(1.75rem,1.25rem+2vw,2.75rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white sm:mt-5">
              Ready for your Dubai <span className="gold-text-gradient">desert adventure?</span>
            </h2>
            <p className="mt-4 max-w-lg text-[0.9375rem] leading-relaxed text-white/85 sm:mt-5 sm:text-base">
              Reserve today and pay on the day. Red dunes, a desert sunset and an evening of Arabian hospitality.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row">
              <Link href="/booking" className="btn-gold group w-full px-6 py-3 sm:w-auto" id="cta-book-safari-now">
                <span>Book Your Safari</span>
                <ArrowRight className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full px-6 py-3 sm:w-auto">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
