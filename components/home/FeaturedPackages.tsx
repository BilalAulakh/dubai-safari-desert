import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Package } from "@/types";
import PackageCard, { toPackageCardData } from "@/components/packages/PackageCard";
import ScrollReveal from "@/components/common/ScrollReveal";
import { HOMEPAGE_GROUP_SIZE, HOMEPAGE_PACKAGE_GROUPS, PACKAGE_FILTERS } from "@/lib/config/packageGroups";

interface FeaturedPackagesProps {
  packages: Package[];
}

// Homepage shows a short, grouped selection; the full catalogue lives on /packages
export default function FeaturedPackages({ packages }: FeaturedPackagesProps) {
  const bySlug = new Map(packages.filter((p) => p.active).map((p) => [p.slug, p]));

  // Flatten the configured groups into one ordered list (no group headings on the page)
  const homepagePackages: Package[] = [];
  const shown = new Set<string>(); // a package appears at most once

  for (const group of HOMEPAGE_PACKAGE_GROUPS) {
    const max = group.max ?? HOMEPAGE_GROUP_SIZE;
    const groupPackages = group.slugs
      .map((slug) => bySlug.get(slug))
      .filter((p): p is Package => Boolean(p) && !shown.has(p!.slug))
      .slice(0, max);
    for (const filterId of group.fill ?? []) {
      const filter = PACKAGE_FILTERS.find((f) => f.id === filterId);
      if (!filter) continue;
      for (const pkg of bySlug.values()) {
        if (groupPackages.length >= max) break;
        if (filter.matches(pkg) && !shown.has(pkg.slug) && !groupPackages.includes(pkg)) {
          groupPackages.push(pkg);
        }
      }
    }
    groupPackages.forEach((p) => shown.add(p.slug));
    homepagePackages.push(...groupPackages);
  }

  const [lead, ...rest] = homepagePackages;

  return (
    <section className="section-y overflow-hidden bg-surface-alt" id="featured-experiences" aria-labelledby="experiences-heading">
      {/* Old in-page anchor kept for any existing #packages links */}
      <span id="packages" className="sr-only" />
      <div className="container-page">
        <ScrollReveal>
          <div className="mb-12 flex flex-col justify-between gap-6 lg:mb-14 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="kicker">Curated Safari Experiences</p>
              <h2 id="experiences-heading" className="mt-5 font-display text-h2 font-extrabold text-ink">
                Dubai Desert Safari <span className="gold-text-gradient">Experiences</span>
              </h2>
              <p className="mt-5 text-body-lg text-muted">
                Discover Dubai&apos;s golden dunes with thrilling dune bashing, quad biking, dune buggy rides, and unforgettable
                evenings at a traditional Bedouin desert camp.
              </p>
            </div>
            <Link href="/packages" className="btn-outline group shrink-0 self-start lg:self-auto">
              <span>View all packages</span>
              <ArrowRight className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>

        {/* Lead experience as a wide photo card, then the rest in rows of three (two on tablets) */}
        {lead && (
          <ScrollReveal className="min-w-0">
            <PackageCard pkg={toPackageCardData(lead)} priority variant="feature" />
          </ScrollReveal>
        )}
        {rest.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-7 lg:grid-cols-3 lg:gap-7">
            {rest.map((pkg, i) => (
              <ScrollReveal key={pkg.id} delay={(i % 3) * 90} className="h-full min-w-0">
                <PackageCard pkg={toPackageCardData(pkg)} />
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
