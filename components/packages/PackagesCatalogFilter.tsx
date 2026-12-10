"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, ArrowUpDown, Compass, Flame, ShieldAlert } from "lucide-react";
import { Package } from "@/types";
import { PACKAGE_FILTERS, isPackageFilterId, type PackageFilterId } from "@/lib/config/packageGroups";
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks";
import {
  setSearchQuery,
  setSelectedDuration,
  setSortBy,
} from "@/lib/redux/slices/packagesSlice";
import PackageCard, { toPackageCardData } from "./PackageCard";

interface PackagesCatalogFilterProps {
  initialPackages: Package[];
}

interface CategoryTab {
  id: PackageFilterId;
  label: string;
  icon: string;
}

const TAB_ICONS: Record<PackageFilterId, string> = {
  all: "✨",
  classic: "🐪",
  "private-vip": "🚙",
  adrenaline: "🏍️",
  overnight: "🏕️",
};

const CATEGORY_TABS: CategoryTab[] = [
  { id: "all", label: "All Tours", icon: TAB_ICONS.all },
  ...PACKAGE_FILTERS.map((f) => ({ id: f.id, label: f.label, icon: TAB_ICONS[f.id] })),
];

export default function PackagesCatalogFilter({
  initialPackages,
}: PackagesCatalogFilterProps) {
  const dispatch = useAppDispatch();
  const { searchQuery, selectedDuration, sortBy } = useAppSelector(
    (state) => state.packages
  );

  const [selectedCategory, setSelectedCategory] = useState<PackageFilterId>("all");

  // Deep links like /packages?category=adrenaline. Read after mount so the page stays statically rendered.
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("category");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the URL
    if (isPackageFilterId(fromUrl)) setSelectedCategory(fromUrl);
  }, []);

  const selectCategory = (id: PackageFilterId) => {
    setSelectedCategory(id);
    const url = new URL(window.location.href);
    if (id === "all") url.searchParams.delete("category");
    else url.searchParams.set("category", id);
    window.history.replaceState(null, "", url);
  };

  // Always the server's packages (Supabase). The Redux store starts out holding the
  // hardcoded list from lib/data/packages.ts, which once showed retired packages here.
  const allPackages = initialPackages;

  // Compute category counts
  const categoryCounts = useMemo(() => {
    const active = allPackages.filter((p) => p.active);
    const counts = { all: active.length } as Record<PackageFilterId, number>;
    for (const f of PACKAGE_FILTERS) counts[f.id] = active.filter(f.matches).length;
    return counts;
  }, [allPackages]);

  // Compute available duration tags
  const durations = useMemo(() => {
    const list = new Set(allPackages.map((p) => p.duration));
    return ["all", ...Array.from(list)];
  }, [allPackages]);

  // Filter & Sort
  const filteredPackages = useMemo(() => {
    return allPackages
      .filter((pkg) => {
        if (!pkg.active) return false;

        // Category filter
        if (selectedCategory !== "all") {
          const filter = PACKAGE_FILTERS.find((f) => f.id === selectedCategory);
          if (filter && !filter.matches(pkg)) return false;
        }

        // Search filter
        const query = searchQuery.toLowerCase().trim();
        const matchesSearch =
          query === "" ||
          pkg.name.toLowerCase().includes(query) ||
          pkg.short_description.toLowerCase().includes(query) ||
          (pkg.badges && pkg.badges.some((b) => b.toLowerCase().includes(query))) ||
          pkg.inclusions.some((inc) => inc.toLowerCase().includes(query));

        // Duration filter
        const matchesDuration =
          selectedDuration === "all" || pkg.duration === selectedDuration;

        return matchesSearch && matchesDuration;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        if (sortBy === "rating") return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [allPackages, selectedCategory, searchQuery, selectedDuration, sortBy]);

  return (
    <div className="min-w-0 space-y-8">
      {/* 1. Category Tabs Navigation (scrolls sideways on narrow screens instead of widening the page) */}
      <div className="flex w-full min-w-0 items-center gap-2.5 overflow-x-auto no-scrollbar pb-2 pt-1 border-b border-[#5148E8]/15">
        {CATEGORY_TABS.map((tab) => {
          const isSelected = selectedCategory === tab.id;
          const count = categoryCounts[tab.id] || 0;

          return (
            <button
              key={tab.id}
              onClick={() => selectCategory(tab.id)}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all duration-200 flex items-center gap-2 cursor-pointer shadow-sm ${
                isSelected
                  ? "bg-[#5148E8] text-white shadow-md shadow-[#5148E8]/20 scale-102"
                  : "bg-white dark:bg-[#1D1A3A] text-[#5E5B75] dark:text-[#A6A3BE] hover:text-[#17152E] dark:hover:text-white border border-[#5148E8]/20"
              }`}
            >
              <span className="text-base">{tab.icon}</span>
              <span>{tab.label}</span>
              <span
                className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                  isSelected
                    ? "bg-[#17152E] text-[#D6B36A]"
                    : "bg-[#F2F0F9] dark:bg-[#17152E] text-[#4038C4] dark:text-[#A6A3BE]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* 2. Search & Toolbar */}
      <div className="bg-white dark:bg-[#1D1A3A] p-4 sm:p-6 rounded-2xl border border-[#5148E8]/20 shadow-md flex flex-col lg:flex-row items-center justify-between gap-4 transition-colors duration-200">
        {/* Search Bar */}
        <div className="relative w-full lg:w-96 lg:shrink-0">
          <Search className="w-4 h-4 text-[#5148E8] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
            placeholder="Search tours (e.g. BOGO, buggy, VIP, quad)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-[#5148E8]/25 bg-[#F7F6FB]/60 dark:bg-[#17152E]/60 text-[#17152E] dark:text-[#F7F6FB] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#5148E8] focus:border-[#5148E8] transition-all placeholder:text-gray-400"
          />
        </div>

        {/* Duration Tags & Sort Dropdown */}
        <div className="w-full min-w-0 lg:w-auto flex flex-wrap items-center justify-between lg:justify-end gap-3">
          {/* Duration Filters */}
          <div className="flex min-w-0 max-w-full items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            {durations.map((dur) => (
              <button
                key={dur}
                onClick={() => dispatch(setSelectedDuration(dur))}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedDuration === dur
                    ? "bg-[#5148E8] text-white font-bold shadow-sm"
                    : "bg-[#F2F0F9] dark:bg-[#17152E] text-[#5E5B75] dark:text-[#A6A3BE] hover:text-[#17152E] dark:hover:text-white"
                }`}
              >
                {dur === "all" ? "All Durations" : dur}
              </button>
            ))}
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-1.5 ml-auto lg:ml-0">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#5148E8]" />
            <select
              value={sortBy}
              onChange={(e) => dispatch(setSortBy(e.target.value as any))}
              className="text-xs font-semibold bg-[#F2F0F9] dark:bg-[#17152E] text-[#17152E] dark:text-[#F7F6FB] border border-[#5148E8]/20 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#5148E8] cursor-pointer"
            >
              <option value="featured">Featured First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* 3. Results Count Bar */}
      <div className="flex items-center justify-between text-xs text-[#5E5B75] dark:text-[#A6A3BE] px-1">
        <span>
          Showing <strong>{filteredPackages.length}</strong> desert tour
          {filteredPackages.length !== 1 ? "s" : ""}
          {selectedCategory !== "all" && (
            <span> in <strong className="text-[#4038C4] dark:text-[#D6B36A]">{CATEGORY_TABS.find((t) => t.id === selectedCategory)?.label}</strong></span>
          )}
        </span>
        {(searchQuery || selectedDuration !== "all" || selectedCategory !== "all") && (
          <button
            onClick={() => {
              dispatch(setSearchQuery(""));
              dispatch(setSelectedDuration("all"));
              selectCategory("all");
            }}
            className="text-[#4038C4] dark:text-[#D6B36A] hover:underline font-semibold cursor-pointer"
          >
            Reset all filters
          </button>
        )}
      </div>

      {/* 4. Package Cards Grid */}
      {filteredPackages.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredPackages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={toPackageCardData(pkg)} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white dark:bg-[#1D1A3A] rounded-3xl border border-[#5148E8]/20 p-8 shadow-sm">
          <p className="font-heading text-xl font-bold text-[#17152E] dark:text-[#F7F6FB]">
            No safari packages match your current search.
          </p>
          <p className="text-xs text-[#5E5B75] dark:text-[#A6A3BE] mt-2">
            Try choosing a different category or clearing search terms.
          </p>
          <button
            onClick={() => {
              dispatch(setSearchQuery(""));
              dispatch(setSelectedDuration("all"));
              selectCategory("all");
            }}
            className="btn-gold mt-6 cursor-pointer"
          >
            Show All Safari Tours
          </button>
        </div>
      )}
    </div>
  );
}
