"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  X,
} from "lucide-react";
import { InstagramIcon } from "@/components/BrandIcons";
import { StretchDisplayText } from "@/components/StretchDisplayText";
import { siteContent, type CategorySlug, type WorkItem } from "@/data/content";

export function WorkGalleryClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const paramCategory = searchParams.get("category") ?? "all";

  const validSlugs = useMemo(
    () => new Set<string>(siteContent.workCategories.map((c) => c.slug)),
    []
  );

  const activeCategory = validSlugs.has(paramCategory) ? paramCategory : "all";
  const [selectedItem, setSelectedItem] = useState<WorkItem | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === "all") return siteContent.workItems;
    return siteContent.workItems.filter(
      (item) => item.category === (activeCategory as CategorySlug)
    );
  }, [activeCategory]);

  const handleCategoryChange = (slug: string) => {
    if (slug === "all") {
      router.replace("/work", { scroll: false });
    } else {
      router.replace(`/work?category=${slug}`, { scroll: false });
    }
  };

  const navigateModal = useCallback(
    (direction: -1 | 1) => {
      if (!selectedItem || filteredItems.length === 0) return;
      const idx = filteredItems.findIndex((i) => i.id === selectedItem.id);
      if (idx === -1) return;
      const nextIdx =
        (idx + direction + filteredItems.length) % filteredItems.length;
      setSelectedItem(filteredItems[nextIdx]);
    },
    [selectedItem, filteredItems]
  );

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedItem(null);
      if (e.key === "ArrowLeft") navigateModal(-1);
      if (e.key === "ArrowRight") navigateModal(1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedItem, navigateModal]);

  return (
    <div data-header-theme="dark" className="min-h-screen bg-[#0C0C0C] text-white">
      {/* Editorial Header */}
      <section className="mx-auto max-w-[1360px] px-5 pt-32 pb-10 md:px-10 md:pt-40 md:pb-14">
        <p className="text-[11px] font-medium tracking-[0.28em] text-[#E59A3C] uppercase">
          SELECTED ARCHIVE
        </p>
        <div className="mt-2 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h1 className="font-display text-[clamp(4.5rem,14vw,10.5rem)] leading-[0.86] uppercase text-white">
            <StretchDisplayText text="WORK" />
          </h1>
          <p className="max-w-[440px] text-sm leading-relaxed text-[#999999]">
            Curated frames across short films, brand commercials, weddings,
            music videos, automotive rollers, and studio content.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-10 flex flex-wrap gap-2.5 border-y border-white/10 py-5"
        >
          {siteContent.workCategories.map((cat) => {
            const isSelected = activeCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleCategoryChange(cat.slug)}
                className={`rounded-full px-4 py-2 text-xs font-medium tracking-wider uppercase transition-all duration-200 ${
                  isSelected
                    ? "bg-[#E59A3C] text-[#0C0C0C]"
                    : "border border-white/15 bg-transparent text-white/80 hover:border-white/50 hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Filtered Grid */}
      <section className="mx-auto max-w-[1360px] px-5 pb-24 md:px-10 md:pb-32">
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="group flex flex-col overflow-hidden rounded-[10px] border border-white/10 bg-[#141414]"
              >
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="relative aspect-[4/3] w-full overflow-hidden text-left"
                  aria-label={`Open project details for ${item.title}`}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    priority={idx < 3}
                    sizes="(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 420px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-90"
                  />
                  <span className="absolute top-4 left-4 rounded-full border border-white/20 bg-black/55 px-3 py-1 text-[10px] font-medium tracking-[0.2em] text-white uppercase backdrop-blur-sm">
                    {item.categoryLabel}
                  </span>
                  <span className="absolute right-4 bottom-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white transition-colors duration-300 group-hover:border-[#E59A3C] group-hover:bg-[#E59A3C] group-hover:text-[#0C0C0C]">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h2 className="text-base font-medium text-white transition-colors group-hover:text-[#E59A3C]">
                      <button
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        className="text-left"
                      >
                        {item.title}
                      </button>
                    </h2>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#999999]">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-[#777777]">
                    <span className="truncate">{item.client}</span>
                    <span className="shrink-0 text-white/60">{item.role}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Lightbox / Project Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-md md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[90vh] w-full max-w-[1060px] grid-cols-1 overflow-y-auto rounded-[12px] border border-white/15 bg-[#121212] md:grid-cols-12"
            >
              {/* Close & Prev/Next controls */}
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close project detail"
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white hover:border-[#E59A3C] hover:text-[#E59A3C]"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Left Visual */}
              <div className="relative aspect-[4/3] w-full bg-black md:col-span-7 md:aspect-auto md:min-h-[460px]">
                <Image
                  src={selectedItem.image}
                  alt={selectedItem.alt}
                  fill
                  sizes="(max-width: 768px) 95vw, 620px"
                  className="object-cover"
                />
                {filteredItems.length > 1 && (
                  <div className="absolute inset-x-4 bottom-4 flex justify-between">
                    <button
                      type="button"
                      onClick={() => navigateModal(-1)}
                      aria-label="Previous project"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/65 text-white hover:border-[#E59A3C] hover:text-[#E59A3C]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateModal(1)}
                      aria-label="Next project"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/65 text-white hover:border-[#E59A3C] hover:text-[#E59A3C]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Right Details */}
              <div className="flex flex-col justify-between p-6 md:col-span-5 md:p-8">
                <div>
                  <span className="inline-block rounded-full border border-[#E59A3C]/40 bg-[#E59A3C]/10 px-3 py-1 text-[10px] font-medium tracking-[0.2em] text-[#E59A3C] uppercase">
                    {selectedItem.categoryLabel}
                  </span>
                  <h2 className="mt-4 text-xl font-semibold text-white md:text-2xl">
                    {selectedItem.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#A3A3A3]">
                    {selectedItem.summary}
                  </p>

                  <dl className="mt-6 space-y-3 border-t border-white/10 pt-5 text-xs">
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#777777] uppercase">Client</dt>
                      <dd className="text-right font-medium text-white">
                        {selectedItem.client}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#777777] uppercase">Role</dt>
                      <dd className="text-right font-medium text-white">
                        {selectedItem.role}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#777777] uppercase">Location</dt>
                      <dd className="inline-flex items-center gap-1 text-right font-medium text-white">
                        <MapPin className="h-3 w-3 text-[#E59A3C]" aria-hidden="true" />
                        {selectedItem.location}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#777777] uppercase">Tech / Rig</dt>
                      <dd className="text-right text-white/85">
                        {selectedItem.cameraSpecs}
                      </dd>
                    </div>
                  </dl>

                  <p className="mt-5 rounded-md border border-dashed border-white/15 bg-white/[0.03] px-3 py-2 text-[11px] text-[#E59A3C]">
                    {selectedItem.placeholderNote}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-3 pt-4">
                  {selectedItem.instagramUrl && (
                    <a
                      href={selectedItem.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#E59A3C] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#0C0C0C] uppercase transition-opacity hover:opacity-90"
                    >
                      <InstagramIcon className="h-3.5 w-3.5" />
                      <span>View on Instagram</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedItem(null);
                      router.push("/contact");
                    }}
                    className="rounded-full border border-white/25 px-5 py-2.5 text-xs font-medium tracking-wider text-white uppercase hover:border-[#E59A3C] hover:text-[#E59A3C]"
                  >
                    Book Similar Shoot
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
