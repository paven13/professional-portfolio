"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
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
    <div data-header-theme="dark" className="min-h-screen bg-[#101010] text-[#F2EFE6]">
      {/* Editorial Header */}
      <section className="mx-auto max-w-[1360px] px-5 pt-32 pb-10 md:px-10 md:pt-40 md:pb-14">
        <p className="inline-flex items-center rounded-full bg-[#4F5D34] px-3 py-0.5 text-[11px] font-medium tracking-[0.28em] text-[#F2EFE6] uppercase">
          SELECTED ARCHIVE
        </p>
        <div className="mt-2 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h1 className="font-display text-[clamp(3rem,8vw,6rem)] leading-[0.94] font-normal uppercase tracking-[0.04em] text-[#F2EFE6]">
            <StretchDisplayText text="WORK" />
          </h1>
          <p className="max-w-[440px] text-sm leading-relaxed text-[#F2EFE6]/65">
            Curated frames across short films, brand commercials, weddings,
            music videos, automotive rollers, and studio content.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-10 flex flex-wrap gap-2.5 border-y border-[#292929] py-5"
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
                    ? "bg-[#4F5D34] text-[#F2EFE6]"
                    : "border border-[#292929] bg-[#292929]/40 text-[#F2EFE6]/80 hover:border-[#4F5D34] hover:text-[#F2EFE6]"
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
                className="group flex flex-col overflow-hidden rounded-[10px] border border-[#292929] bg-[#292929]/45"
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
                    className="absolute inset-0 bg-gradient-to-t from-[#101010]/80 via-[#101010]/15 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-90"
                  />
                  <span className="absolute top-4 left-4 rounded-full border border-[#F2EFE6]/20 bg-[#101010]/65 px-3 py-1 text-[10px] font-medium tracking-[0.2em] text-[#F2EFE6] uppercase backdrop-blur-sm">
                    {item.categoryLabel}
                  </span>
                  <span className="absolute right-4 bottom-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F2EFE6]/25 bg-[#101010]/65 text-[#F2EFE6] transition-colors duration-300 group-hover:border-[#4F5D34] group-hover:bg-[#4F5D34] group-hover:text-[#F2EFE6]">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h2 className="text-base font-medium text-[#F2EFE6] transition-colors group-hover:text-[#F2EFE6]">
                      <button
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        className="text-left"
                      >
                        {item.title}
                      </button>
                    </h2>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#F2EFE6]/65">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#292929] pt-3 text-[11px] text-[#F2EFE6]/50">
                    <span className="truncate">{item.client}</span>
                    <span className="shrink-0 text-[#F2EFE6]/70">{item.role}</span>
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#101010]/90 p-4 backdrop-blur-md md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[460px] overflow-hidden rounded-[12px] border border-[#292929] bg-[#101010] shadow-2xl"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close video"
                className="absolute top-3 right-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#292929] bg-[#101010]/80 text-[#F2EFE6] hover:border-[#4F5D34] hover:bg-[#4F5D34]"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Video Player */}
              <div className="relative flex aspect-[9/16] max-h-[85vh] w-full items-center justify-center bg-[#101010]">
                {selectedItem.videoUrl ? (
                  <video
                    key={selectedItem.videoUrl}
                    src={selectedItem.videoUrl}
                    poster={selectedItem.image}
                    controls
                    autoPlay
                    playsInline
                    className="h-full w-full bg-[#101010] object-contain"
                  />
                ) : (
                  <Image
                    src={selectedItem.image}
                    alt={selectedItem.alt}
                    fill
                    sizes="(max-width: 768px) 95vw, 460px"
                    className="object-cover"
                  />
                )}
                {filteredItems.length > 1 && (
                  <div className="pointer-events-none absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between">
                    <button
                      type="button"
                      onClick={() => navigateModal(-1)}
                      aria-label="Previous video"
                      className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-[#F2EFE6]/25 bg-[#101010]/75 text-[#F2EFE6] hover:border-[#4F5D34] hover:bg-[#4F5D34]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateModal(1)}
                      aria-label="Next video"
                      className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-[#F2EFE6]/25 bg-[#101010]/75 text-[#F2EFE6] hover:border-[#4F5D34] hover:bg-[#4F5D34]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
