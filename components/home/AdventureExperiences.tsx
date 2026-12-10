import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Activity } from "@/types";
import { optimizeImageUrl } from "@/lib/utils";
import ScrollReveal from "@/components/common/ScrollReveal";

// One large tile and four small ones fill a 4 x 2 mosaic on desktop
const HOME_ACTIVITY_COUNT = 5;

// Photo mosaic of the activities on /activities (same data, same order). Phones get a swipeable row.
export default function AdventureExperiences({ activities }: { activities: Activity[] }) {
  const shown = activities.slice(0, HOME_ACTIVITY_COUNT);
  if (shown.length === 0) return null;

  return (
    <section className="section-y overflow-hidden bg-white dark:bg-dune-950" aria-labelledby="adventures-heading">
      <div className="container-page">
        <ScrollReveal>
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end lg:mb-12">
            <div className="max-w-2xl">
              <p className="kicker">Adventures &amp; Heritage</p>
              <h2 id="adventures-heading" className="mt-5 font-display text-h2 font-extrabold text-ink">
                Dubai Desert Safari <span className="gold-text-gradient">Activities</span>
              </h2>
            </div>
            <Link href="/activities" className="btn-outline group shrink-0 self-start md:self-auto">
              <span>View all activities</span>
              <ArrowRight className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>

        <ul className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:auto-rows-[18rem] lg:grid-cols-4 lg:gap-5">
          {shown.map((a, i) => {
            const isLead = i === 0;
            return (
              <li
                key={a.id}
                className={`w-[80%] shrink-0 snap-start sm:w-auto ${isLead ? "sm:col-span-2 lg:row-span-2" : ""}`}
              >
                <Link
                  href="/activities"
                  className={`group relative isolate flex h-full flex-col justify-end overflow-hidden rounded-2xl bg-dune-900 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 ${
                    isLead ? "min-h-[26rem] sm:min-h-[24rem] lg:min-h-0" : "min-h-[26rem] sm:min-h-[20rem] lg:min-h-0"
                  }`}
                >
                  <img
                    src={optimizeImageUrl(a.image, isLead ? 1100 : 600)}
                    alt={a.name}
                    width={isLead ? 1100 : 600}
                    height={isLead ? 1100 : 600}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-1200 ease-out-soft motion-safe:group-hover:scale-[1.06]"
                  />
                  {/* Shade only under the text */}
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-dune-950/90 via-dune-950/25 to-transparent" aria-hidden="true" />
                  <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-colors duration-300 group-hover:bg-white group-hover:text-dune-900">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>

                  <div className={isLead ? "p-6 sm:p-8" : "p-5"}>
                    <span className="block h-px w-8 bg-amber-500" aria-hidden="true" />
                    <h3 className={`mt-3 font-display font-bold text-white ${isLead ? "text-2xl sm:text-3xl" : "text-lg"}`}>{a.name}</h3>
                    {/* Small desktop tiles open their description on hover or keyboard focus */}
                    <p
                      className={`text-sm leading-relaxed text-white/85 ${
                        isLead
                          ? "mt-2 max-w-md sm:text-base"
                          : "mt-1.5 transition-[max-height,opacity] duration-500 ease-out-soft lg:max-h-0 lg:overflow-hidden lg:opacity-0 lg:group-hover:max-h-40 lg:group-hover:opacity-100 lg:group-focus-visible:max-h-40 lg:group-focus-visible:opacity-100"
                      }`}
                    >
                      {a.description}
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
