import Link from "next/link";
import { ArrowRight, Compass, Send, Sun, CheckCircle2 } from "lucide-react";
import ScrollReveal from "@/components/common/ScrollReveal";

export default function HowItWorks() {
  const steps = [
    {
      step: "01",
      icon: Compass,
      title: "Choose Your Safari",
      description: "Browse our signature evening, sunrise, overnight, or private VIP packages to find your ideal adventure.",
    },
    {
      step: "02",
      icon: Send,
      title: "Submit Booking Request",
      description: "Select your preferred date, party size, and Dubai pickup address. Zero advance card required.",
    },
    {
      step: "03",
      icon: CheckCircle2,
      title: "Receive Confirmation",
      description: "Our reservation team confirms your schedule and pickup timing instantly via WhatsApp or message.",
    },
    {
      step: "04",
      icon: Sun,
      title: "Enjoy Your Adventure",
      description: "Your 4x4 arrives at your doorstep. Experience high red dune bashing, camel rides, and starlit hospitality.",
    },
  ];

  return (
    <section className="section-y relative overflow-hidden bg-surface-alt" aria-labelledby="how-heading">
      <div className="container-page relative">
        <ScrollReveal>
          <div className="mx-auto mb-14 max-w-2xl text-center lg:mb-16">
            <p className="kicker justify-center after:h-px after:w-8 after:bg-amber-500 after:content-['']">Seamless &amp; Card-Free</p>
            <h2 id="how-heading" className="mt-5 font-display text-h2 font-extrabold text-ink">
              How your desert safari <span className="gold-text-gradient">works</span>
            </h2>
            <p className="mt-5 text-body-lg text-muted">
              Reserve your Dubai desert adventure in 4 simple steps, with no upfront payment.
            </p>
          </div>
        </ScrollReveal>

        {/* A timeline: numbered stops joined by a fine line (across on desktop, down on phones) */}
        <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <span className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-7 hidden h-px bg-gradient-to-r from-amber-500/0 via-amber-500/60 to-amber-500/0 lg:block" aria-hidden="true" />
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <li key={item.step} className="relative">
                <ScrollReveal delay={index * 110} className="h-full">
                  <div className="flex gap-5 lg:flex-col lg:items-center lg:text-center">
                    <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white text-brand-500 shadow-card ring-1 ring-line dark:bg-dune-900 dark:text-brand-300">
                      <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                      <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-dune-900 text-[0.6875rem] font-bold text-amber-300 dark:bg-amber-500 dark:text-dune-900">
                        {index + 1}
                      </span>
                    </span>
                    <div className="lg:mt-6">
                      <h3 className="font-display text-lg font-bold text-ink">{item.title}</h3>
                      <p className="mt-2 text-small leading-relaxed text-muted lg:mx-auto lg:max-w-[16rem]">{item.description}</p>
                    </div>
                  </div>
                </ScrollReveal>
              </li>
            );
          })}
        </ol>

        <div className="mt-14 text-center">
          <Link href="/booking" className="btn-gold btn-lg group">
            <span>Book Your Safari</span>
            <ArrowRight className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
