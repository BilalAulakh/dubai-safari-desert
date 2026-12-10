import Link from "next/link";
import { ArrowRight, Award, Car, Clock, HeartHandshake, Headphones, MapPin, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config/site";
import ScrollReveal from "@/components/common/ScrollReveal";

// The three principles from the About page, word for word
const PRINCIPLES = [
  {
    icon: ShieldCheck,
    title: "Safety Above All",
    text: "We enforce rigorous vehicle maintenance, install certified internal roll-cages, and employ licensed safari drivers who undergo regular desert driving certifications.",
  },
  {
    icon: HeartHandshake,
    title: "Warm Arabian Hospitality",
    text: "From the moment our marshal arrives at your hotel lobby to the steaming cups of traditional Gahwa and fresh dates served at our camp, you are treated as an honored guest.",
  },
  {
    icon: Award,
    title: "Quality Experiences",
    text: "We believe in delivering genuine value. That means freshly prepared buffet meals, clean camp washroom facilities, and unhurried sunset photo stops.",
  },
];

// Facts the business already states elsewhere on the site (trust band, booking page, contact details)
const FACTS = [
  { icon: MapPin, text: "Lahbab red dunes" },
  { icon: Car, text: "Own 4x4 Land Cruiser fleet" },
  { icon: Clock, text: `Free cancellation up to ${SITE_CONFIG.trust.freeCancellationHours}h` },
  { icon: Headphones, text: SITE_CONFIG.contact.supportHours },
];

export default function WhyChooseUs() {
  return (
    <section className="on-dark section-y relative overflow-hidden bg-dune-900 text-white" aria-labelledby="why-heading">
      {/* Soft indigo and champagne glows, decorative only */}
      <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-brand-500/20 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl" aria-hidden="true" />

      <div className="container-page relative">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <ScrollReveal>
            <div className="lg:sticky lg:top-32">
              <p className="kicker text-amber-300">Our Guiding Principles</p>
              <h2 id="why-heading" className="mt-5 font-display text-h2 font-extrabold text-white">
                What Guides <span className="gold-text-gradient">Safari Dune Tours</span>
              </h2>
              <Link href="/about" className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white/85 transition-colors hover:text-amber-300">
                <span>Read our story</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          <ol className="divide-y divide-white/10 border-y border-white/10">
            {PRINCIPLES.map((p, i) => (
              <li key={p.title}>
                <ScrollReveal delay={i * 100}>
                  <div className="grid gap-4 py-8 sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:gap-6 sm:py-10">
                    <span className="font-display text-4xl font-extrabold leading-none text-amber-500/90" aria-hidden="true">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="flex items-center gap-3 font-display text-h3 font-bold text-white">
                        <p.icon className="h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
                        {p.title}
                      </h3>
                      <p className="mt-3 max-w-xl leading-relaxed text-sand-400">{p.text}</p>
                    </div>
                  </div>
                </ScrollReveal>
              </li>
            ))}
          </ol>
        </div>

        <ul className="mt-14 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {FACTS.map((f) => (
            <li key={f.text} className="flex items-center gap-3 text-sm font-medium text-white/85">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-amber-500/40 text-amber-300">
                <f.icon className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              {f.text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
