import Link from "next/link";
import { Star, MessageSquarePlus, ArrowRight, Quote } from "lucide-react";
import { Review } from "@/types";
import { formatDate } from "@/lib/utils";
import ScrollReveal from "@/components/common/ScrollReveal";

interface HomeReviewsProps {
  reviews: Review[];
}

function Stars({ rating, size = "h-4 w-4" }: { rating: number; size?: string }) {
  return (
    <div className="flex items-center gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {[...Array(5)].map((_, i) => (
        <Star key={i} className={`${size} ${i < rating ? "fill-amber-500 text-amber-500" : "text-line"}`} aria-hidden="true" />
      ))}
    </div>
  );
}

function Reviewer({ review }: { review: Review }) {
  return (
    <figcaption className="flex items-center gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-dune-900 font-display text-base font-semibold text-amber-300">
        {review.customer_name.trim().charAt(0).toUpperCase()}
      </span>
      <span>
        <span className="block text-sm font-semibold text-ink">{review.customer_name}</span>
        <span className="block text-xs text-muted">
          {[review.country, formatDate(review.created_at)].filter(Boolean).join(" · ")}
        </span>
      </span>
    </figcaption>
  );
}

// Only approved reviews from the database; nothing is invented when there are none
export default function HomeReviews({ reviews }: HomeReviewsProps) {
  const [lead, ...others] = (reviews || []).slice(0, 3);

  return (
    <section className="section-y bg-white dark:bg-dune-950" aria-labelledby="reviews-heading">
      <div className="container-page">
        <ScrollReveal>
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end lg:mb-14">
            <div className="max-w-2xl">
              <p className="kicker">Guest Experiences</p>
              <h2 id="reviews-heading" className="mt-5 font-display text-h2 font-extrabold text-ink">
                Stories from the <span className="gold-text-gradient">dunes</span>
              </h2>
              <p className="mt-4 text-body-lg text-muted">Feedback from guests who rode the dunes with us.</p>
            </div>
            <Link href="/review" className="btn-outline shrink-0 self-start md:self-auto">
              <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
              <span>Leave a Review</span>
            </Link>
          </div>
        </ScrollReveal>

        {lead ? (
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-16">
            <ScrollReveal>
              <figure className="relative h-full rounded-2xl bg-surface-alt p-8 sm:p-10">
                <Quote className="h-10 w-10 fill-brand-500 text-brand-500" aria-hidden="true" />
                <Stars rating={lead.rating} />
                <blockquote className="mt-5 font-display text-[clamp(1.25rem,1.1rem+0.6vw,1.625rem)] font-semibold leading-snug tracking-tight text-ink">
                  &ldquo;{lead.comment}&rdquo;
                </blockquote>
                <div className="mt-8 border-t border-line pt-6">
                  <Reviewer review={lead} />
                </div>
              </figure>
            </ScrollReveal>

            {others.length > 0 && (
              <div className="divide-y divide-line">
                {others.map((rev, i) => (
                  <ScrollReveal key={rev.id} delay={(i + 1) * 100}>
                    <figure className="py-7 first:pt-0 last:pb-0">
                      <Stars rating={rev.rating} />
                      <blockquote className="mt-3 leading-relaxed text-ink/85">&ldquo;{rev.comment}&rdquo;</blockquote>
                      <div className="mt-5">
                        <Reviewer review={rev} />
                      </div>
                    </figure>
                  </ScrollReveal>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="mx-auto max-w-xl rounded-2xl bg-surface-alt px-6 py-12 text-center">
            <div className="flex justify-center">
              <Stars rating={5} size="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-display text-h3 font-bold text-ink">Be our next featured reviewer</h3>
            <p className="mt-2 text-sm text-muted">Have you experienced our Dubai Desert Safari? We would love to hear your feedback.</p>
            <Link href="/review" className="btn-gold mt-6">
              <span>Write a Review</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}

        {lead && (
          <div className="mt-12">
            <Link href="/reviews" className="link-arrow min-h-11">
              <span>Read all guest reviews</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
