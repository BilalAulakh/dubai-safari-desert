import { Metadata } from "next";
import { Camera } from "lucide-react";
import { getGalleryItems, getGalleryCategories } from "@/lib/data/store";
import { SITE_CONFIG } from "@/lib/config/site";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import CTASection from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: "Dubai Desert Safari Gallery | Photos & Visual Moments | Safari Dune Tours",
  description:
    "View our stunning photo gallery of Dubai desert safaris, featuring red dune bashing, sunset camel rides, live Arabian shows, and Bedouin camp dinners.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/gallery`,
  },
  openGraph: {
    title: "Dubai Desert Safari Gallery | Safari Dune Tours",
    description:
      "View our stunning photo gallery of Dubai desert safaris, featuring red dune bashing, sunset camel rides, live Arabian shows, and Bedouin camp dinners.",
    url: `${SITE_CONFIG.url}/gallery`,
    siteName: SITE_CONFIG.name,
  },
};

export const revalidate = 86400; // 1 day; admin saves refresh pages on demand

export default async function GalleryPage() {
  const [items, categories] = await Promise.all([getGalleryItems(), getGalleryCategories()]);

  return (
    <div className="bg-[#F7F6FB] dark:bg-[#17152E] text-[#17152E] dark:text-[#F7F6FB] transition-colors duration-200">
      {/* Banner */}
      <section className="on-dark relative pt-32 pb-20 sm:pt-40 sm:pb-24 bg-[#17152E] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-40 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#5148E8] via-transparent to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-[#D6B36A]/40 text-[#D6B36A] text-xs font-semibold uppercase tracking-wider mb-4">
            <Camera className="w-3.5 h-3.5 text-[#D6B36A]" />
            <span>Desert Memories</span>
          </div>
          <h1 className="font-heading text-h1 font-extrabold text-white max-w-4xl mx-auto">
            Dubai Desert Safari <span className="gold-text-gradient">Photo Gallery</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/75 max-w-2xl mx-auto leading-relaxed">
            Explore authentic moments captured across the golden sands of Dubai. Click any image to view in high resolution.
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <GalleryGrid items={items} categories={categories} />
      </section>

      <CTASection />
    </div>
  );
}
