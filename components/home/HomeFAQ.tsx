"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, Plus } from "lucide-react";
import { FAQ } from "@/types";
import ScrollReveal from "@/components/common/ScrollReveal";
import { SITE_CONFIG } from "@/lib/config/site";
import { createWhatsAppUrl } from "@/lib/utils";

interface HomeFAQProps {
  faqs: FAQ[];
}

export default function HomeFAQ({ faqs }: HomeFAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const displayFaqs = faqs.slice(0, 6);
  const whatsappUrl = createWhatsAppUrl(SITE_CONFIG.contact.whatsapp, SITE_CONFIG.whatsappTemplates.general);

  return (
    <section className="section-y bg-white dark:bg-dune-950" aria-labelledby="faq-heading">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <ScrollReveal>
          <div className="lg:sticky lg:top-28">
            <p className="kicker">Before You Book</p>
            <h2 id="faq-heading" className="mt-5 font-display text-h2 font-extrabold text-ink">
              Questions, <span className="gold-text-gradient">answered</span>
            </h2>
            <p className="mt-5 text-body-lg text-muted">Everything you need to know before your Dubai desert safari.</p>

            <div className="on-dark relative mt-8 overflow-hidden rounded-2xl bg-dune-900 p-6 text-white sm:p-7">
              <span className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-500/30 blur-2xl" aria-hidden="true" />
              <p className="relative font-display text-xl font-bold">Still deciding?</p>
              <p className="relative mt-2 text-small text-sand-400">
                Message us and we will help you pick the right safari for your group.
              </p>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp relative mt-5">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </ScrollReveal>

        <div>
          <div className="border-t border-line">
            {displayFaqs.map((faq, index) => {
              const isOpen = openIndex === index;
              const panelId = `home-faq-${index}`;
              return (
                <div key={faq.id} className="border-b border-line">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="group flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                    >
                      <span
                        className={`font-display text-base font-semibold transition-colors sm:text-lg ${
                          isOpen ? "text-brand-500 dark:text-brand-300" : "text-ink group-hover:text-brand-500"
                        }`}
                      >
                        {faq.question}
                      </span>
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,border-color,color] duration-300 ${
                          isOpen ? "rotate-45 border-brand-500 bg-brand-500 text-white" : "border-line text-muted group-hover:border-brand-500 group-hover:text-brand-500"
                        }`}
                        aria-hidden="true"
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>
                  {/* Always rendered; the row height animates between 0 and the answer's height.
                      inert keeps the closed answer out of the tab order and away from screen readers. */}
                  <div
                    id={panelId}
                    role="region"
                    inert={!isOpen}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out-soft ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 pr-14 text-body leading-relaxed text-muted">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8">
            <Link href="/faq" className="link-arrow min-h-11">
              <span>Read the full FAQ</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
