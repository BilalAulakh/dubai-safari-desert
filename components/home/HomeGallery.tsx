import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { GalleryItem } from "@/types";
import { optimizeImageUrl } from "@/lib/utils";
import ScrollReveal from "@/components/common/ScrollReveal";

// Editorial bento: a tall lead photo, a wide one, and four small ones fill a 4-column, 3-row grid
// on desktop; on phones the lead spans both columns and the rest pair up.
const TILES = [
  "col-span-2 row-span-2 lg:col-span-2 lg:row-span-3",
  "col-span-2 lg:col-span-2",
  "",
  "",
  "",
  "",
];

export default function HomeGallery({ items }: { items: GalleryItem[] }) {
  const shown = items.slice(0, TILES.length);
  if (shown.length < 3) return null;

  return (
    <section className="section-y bg-surface-alt" aria-labelledby="gallery-heading">
      <div className="container-page">
        <ScrollReveal>
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end lg:mb-12">
            <div className="max-w-2xl">
              <p className="kicker">Desert Memories</p>
              <h2 id="gallery-heading" className="mt-5 font-display text-h2 font-extrabold text-ink">
                Dubai Desert Safari <span className="gold-text-gradient">Photo Gallery</span>
              </h2>
            </div>
            <Link href="/gallery" className="btn-outline group shrink-0 self-start md:self-auto">
              <span>View full gallery</span>
              <ArrowRight className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <ul className="grid auto-rows-36 grid-cols-2 gap-3 sm:auto-rows-48 sm:gap-4 lg:auto-rows-44 lg:grid-cols-4">
            {shown.map((item, i) => (
              <li key={item.id} className={`group relative overflow-hidden rounded-2xl bg-sand-100 dark:bg-dune-900 ${TILES[i]}`}>
                <img
                  src={optimizeImageUrl(item.image_url, i < 2 ? 1100 : 600)}
                  alt={item.title}
                  width={i < 2 ? 1100 : 600}
                  height={i < 2 ? 800 : 600}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-1200 ease-out-soft motion-safe:group-hover:scale-[1.05]"
                />
                {/* Caption slides up on hover; it is the photo's own title */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-dune-950/85 to-transparent px-4 pb-4 pt-10 opacity-0 transition-[opacity,transform] duration-500 ease-out-soft group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                </div>
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>
    </section>
  );
}
