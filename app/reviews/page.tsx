import { Metadata } from "next";
import Link from "next/link";
import { Star, MessageSquarePlus, ShieldCheck, ShieldAlert } from "lucide-react";
import { getApprovedReviews } from "@/lib/data/store";
import { formatDate } from "@/lib/utils";
import { SITE_CONFIG } from "@/lib/config/site";
import ReviewModal from "@/components/reviews/ReviewModal";
import CTASection from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: "Guest Reviews & Experiences | Safari Dune Tours",
  description:
    "Read feedback from guests who experienced our Dubai desert safaris. Guest comments on dune bashing, camel rides, and camp hospitality.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/reviews`,
  },
  openGraph: {
    title: "Guest Reviews & Experiences | Safari Dune Tours",
    description:
      "Read feedback from guests who experienced our Dubai desert safaris. Guest comments on dune bashing, camel rides, and camp hospitality.",
    url: `${SITE_CONFIG.url}/reviews`,
    siteName: SITE_CONFIG.name,
  },
};

export const dynamic = "force-dynamic";

export default async function ReviewsPage() {
  const reviews = await getApprovedReviews();

  return (
    <div className="bg-[#F7F6FB] dark:bg-[#17152E] text-[#17152E] dark:text-[#F7F6FB] transition-colors duration-200">
      {/* Banner */}
      <section className="on-dark relative pt-32 pb-20 sm:pt-40 sm:pb-24 bg-[#17152E] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-40 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#5148E8] via-transparent to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-[#D6B36A]/40 text-[#D6B36A] text-xs font-semibold uppercase tracking-wider mb-4">
            <Star className="w-3.5 h-3.5 fill-[#5148E8] text-[#D6B36A]" />
            <span>Traveler Experiences</span>
          </div>
          <h1 className="font-heading text-h1 font-extrabold text-white max-w-4xl mx-auto">
            Safari Dune <span className="gold-text-gradient">Guest Reviews</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/75 max-w-2xl mx-auto leading-relaxed">
            Read what our travelers have to say about our desert safaris, licensed drivers, and authentic Arabian hospitality.
          </p>

          <div className="mt-8 flex justify-center">
            <Link
              href="/review"
              className="btn-gold"
            >
              <Star className="w-4 h-4 fill-white" />
              <span>Write a Review</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Community Authenticity Notice */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="p-4 rounded-xl bg-[#5148E8]/10 border border-[#5148E8]/25 text-xs text-[#4038C4] dark:text-[#D6B36A] flex items-start gap-3">
          <ShieldAlert className="w-4 h-4 text-[#5148E8] shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">100% Genuine Guest Feedback:</span> Every review displayed is directly submitted by verified travelers who joined our desert safaris.
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="p-6 rounded-2xl bg-white dark:bg-[#1D1A3A] border border-[#5148E8]/20 shadow-sm flex flex-col justify-between hover:border-[#5148E8]/50 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < rev.rating
                              ? "text-[#5148E8] fill-[#5148E8]"
                              : "text-slate-200 dark:text-white/15"
                          }`}
                        />
                      ))}
                    </div>

                    <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-semibold">
                      Verified Guest
                    </span>
                  </div>

                  <p className="text-sm text-[#17152E]/85 dark:text-[#F7F6FB]/85 leading-relaxed italic mb-6">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-[#5148E8]/15 dark:border-white/10 flex items-center justify-between text-xs">
                  <div>
                    <h4 className="font-heading font-bold text-[#17152E] dark:text-[#F7F6FB]">{rev.customer_name}</h4>
                    <p className="text-[#5E5B75] dark:text-[#A6A3BE]">{rev.country}</p>
                  </div>
                  <span className="text-[#5E5B75] dark:text-[#A6A3BE]">{formatDate(rev.created_at)}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 px-4 rounded-3xl bg-white dark:bg-[#1D1A3A] border border-[#5148E8]/20 max-w-xl mx-auto space-y-4 shadow-sm">
            <div className="flex justify-center text-[#5148E8] gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-7 h-7 fill-[#5148E8]" />
              ))}
            </div>
            <h3 className="font-heading text-2xl font-bold text-[#17152E] dark:text-[#F7F6FB]">
              Be The First Guest Reviewer!
            </h3>
            <p className="text-sm text-[#5E5B75] dark:text-[#A6A3BE] max-w-md mx-auto">
              Share your genuine feedback on our Dubai desert safari experience and help future travelers plan their trip.
            </p>
            <Link
              href="/review"
              className="btn-gold"
            >
              <span>Write Your Review Now</span>
            </Link>
          </div>
        )}
      </section>

      <CTASection />
    </div>
  );
}
