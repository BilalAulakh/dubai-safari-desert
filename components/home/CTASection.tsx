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
      <img
        src="/images/cta-desert-adventure.webp"
        alt=""
        width={1024}
        height={682}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-dune-950/75 via-dune-950/35 to-transparent" aria-hidden="true" />

      <div className="container-page py-20 sm:py-24 lg:py-28">
        <ScrollReveal>
          <div className="max-w-2xl">
            <p className="kicker text-[0.6875rem] text-amber-300 sm:text-xs">No Advance Payment</p>
            <h2 id="cta-heading" className="mt-5 font-display text-[clamp(1.75rem,1.25rem+2vw,2.75rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
              Ready for your Dubai <span className="gold-text-gradient">desert adventure?</span>
            </h2>
            <p className="mt-5 max-w-lg text-[0.9375rem] leading-relaxed text-white/85 sm:text-base">
              Reserve today and pay on the day. Red dunes, a desert sunset and an evening of Arabian hospitality.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/booking" className="btn-gold group px-6 py-3" id="cta-book-safari-now">
                <span>Book Your Safari</span>
                <ArrowRight className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp px-6 py-3">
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
