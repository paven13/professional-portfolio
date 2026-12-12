"use client";

import React, { useCallback, useEffect, useMemo } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { StretchDisplayText } from "@/components/StretchDisplayText";
import { InstagramIcon } from "@/components/BrandIcons";
import { siteContent, type CategorySlug, type WorkItem } from "@/data/content";

export function WorkGalleryClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const paramCategory = searchParams.get("category") ?? "best";

  const validSlugs = useMemo(
    () => new Set<string>(siteContent.workCategories.map((c) => c.slug)),
    []
  );

  const activeCategory = validSlugs.has(paramCategory) ? paramCategory : "best";

  // The open project lives in the URL (?project=id) so a specific video can be shared.
  const selectedId = searchParams.get("project");
  const selectedItem = useMemo<WorkItem | null>(
    () => siteContent.workItems.find((i) => i.id === selectedId) ?? null,
    [selectedId]
  );
  const setSelectedItem = useCallback((item: WorkItem | null) => {
    const params = new URLSearchParams(window.location.search);
    if (item) params.set("project", item.id);
    else params.delete("project");
    const qs = params.toString();
    window.history.replaceState(null, "", qs ? `/work?${qs}` : "/work");
  }, []);

  const filteredItems = useMemo(() => {
    return siteContent.workItems.filter(
      (item) => item.category === (activeCategory as CategorySlug)
    );
  }, [activeCategory]);

  const handleCategoryChange = (slug: string) => {
    router.replace(`/work?category=${slug}`, { scroll: false });
  };

  // Prev/next walks the current filter; if a related pick sits outside it, walk the full archive.
  const navList = useMemo<readonly WorkItem[]>(() => {
    if (selectedItem && filteredItems.some((i) => i.id === selectedItem.id)) {
      return filteredItems;
    }
    return siteContent.workItems;
  }, [selectedItem, filteredItems]);
  const selectedIndex = selectedItem
    ? navList.findIndex((i) => i.id === selectedItem.id)
    : -1;

  const navigateModal = useCallback(
    (direction: -1 | 1) => {
      if (selectedIndex === -1 || navList.length === 0) return;
      const nextIdx = (selectedIndex + direction + navList.length) % navList.length;
      setSelectedItem(navList[nextIdx]);
    },
    [selectedIndex, navList, setSelectedItem]
  );

  // Client-level case study (if one exists) replaces the per-video details in the popup.
  const caseStudy = selectedItem
    ? siteContent.caseStudies[selectedItem.client]
    : undefined;

  // Related work: same client first, then same category, up to 4.
  const relatedItems = useMemo(() => {
    if (!selectedItem) return { label: "", items: [] as WorkItem[] };
    const others = siteContent.workItems.filter((i) => i.id !== selectedItem.id);
    const sameClient = others.filter((i) => i.client === selectedItem.client);
    const sameCategory = others.filter(
      (i) => i.client !== selectedItem.client && i.category === selectedItem.category
    );
    const items = [...sameClient, ...sameCategory].slice(0, 4);
    const label =
      sameClient.length >= items.length
        ? `More from ${selectedItem.client}`
        : sameClient.length === 0
          ? `More ${selectedItem.categoryLabel}`
          : "Related work";
    return { label, items };
  }, [selectedItem]);

  // Lock page scroll while the popup is open.
  useEffect(() => {
    if (!selectedItem) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [selectedItem]);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedItem(null);
      if (e.key === "ArrowLeft") navigateModal(-1);
      if (e.key === "ArrowRight") navigateModal(1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedItem, navigateModal, setSelectedItem]);

  return (
    <div data-header-theme="dark" className="min-h-screen bg-[#101010] text-[#F2EFE6]">
      {/* Editorial Header */}
      <section className="mx-auto max-w-[1360px] px-5 pt-32 pb-10 md:px-10 md:pt-40 md:pb-14">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h1 className="font-display text-[clamp(3rem,8vw,6rem)] leading-[0.94] font-normal uppercase tracking-[0.04em] text-[#F2EFE6]">
            <StretchDisplayText text="WORK" />
          </h1>
          <p className="max-w-[440px] text-sm leading-relaxed text-[#F2EFE6]/65">
            Films and reels made with the brands we&apos;ve collaborated with.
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
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col overflow-hidden rounded-[10px] border border-[#292929] bg-[#292929]/45"
              >
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="relative aspect-[9/16] w-full overflow-hidden text-left"
                  aria-label={`Open project details for ${item.title}`}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    priority={idx < 4}
                    sizes="(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 310px"
                    className={`object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                      // keeps the subject in frame when a widescreen still is cropped to 9:16
                      item.aspect === "landscape" ? "object-[30%_center]" : ""
                    }`}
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

      {/* Project Detail Popup — split view: video left, details + related right */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            // Let the popup scroll natively — Lenis otherwise captures wheel events for the page.
            data-lenis-prevent
            aria-label={selectedItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#101010]/90 p-0 backdrop-blur-md md:items-center md:px-20 md:py-8"
          >
            {/* Prev / next — pinned to the screen edges, outside the popup */}
            {navList.length > 1 &&
              ([
                [-1, "Previous project", "left-2 md:left-5", ChevronLeft],
                [1, "Next project", "right-2 md:right-5", ChevronRight],
              ] as const).map(([dir, label, pos, Icon]) => (
                <button
                  key={label}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigateModal(dir);
                  }}
                  aria-label={label}
                  className={`absolute top-[39svh] z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#F2EFE6]/25 bg-[#101010]/75 text-[#F2EFE6] backdrop-blur-sm transition-colors hover:border-[#4F5D34] hover:bg-[#4F5D34] md:fixed md:top-1/2 md:h-12 md:w-12 ${pos}`}
                >
                  <Icon className="h-5 w-5" />
                </button>
              ))}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative flex w-full max-w-[1080px] flex-col overflow-hidden border-[#292929] bg-[#101010] shadow-2xl md:h-[min(86vh,820px)] md:rounded-[14px] md:border ${
                selectedItem.aspect === "landscape" ? "md:overflow-y-auto" : "md:flex-row"
              }`}
            >
              {/* Close button */}
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close project"
                className="fixed top-3 right-3 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-[#292929] bg-[#101010]/80 text-[#F2EFE6] backdrop-blur-sm hover:border-[#4F5D34] hover:bg-[#4F5D34] md:absolute md:top-4 md:right-4"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Video column */}
              <div
                className={`relative flex shrink-0 items-center justify-center bg-black ${
                  selectedItem.aspect === "landscape" ? "" : "md:h-full md:aspect-[9/16]"
                }`}
              >
                <div
                  className={`relative max-h-[78svh] w-full ${
                    selectedItem.aspect === "landscape" ? "aspect-video" : "aspect-[9/16] md:h-full md:max-h-none"
                  }`}
                >
                  {selectedItem.videoUrl ? (
                    <video
                      key={selectedItem.videoUrl}
                      src={selectedItem.videoUrl}
                      poster={selectedItem.image}
                      controls
                      autoPlay
                      playsInline
                      preload="metadata"
                      className="absolute inset-0 h-full w-full bg-black object-contain"
                    />
                  ) : (
                    <Image
                      src={selectedItem.image}
                      alt={selectedItem.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 480px"
                      className="object-cover"
                    />
                  )}
                </div>
              </div>

              {/* Details column */}
              <motion.div
                key={selectedItem.id}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className={`flex min-w-0 flex-col gap-6 p-6 md:p-9 ${
                  selectedItem.aspect === "landscape" ? "" : "flex-1 md:overflow-y-auto"
                }`}
              >
                <div className="flex items-center justify-between gap-4 pr-12 md:pr-14">
                  <span className="inline-flex rounded-full bg-[#4F5D34] px-3 py-1 text-[10px] font-medium tracking-[0.22em] text-[#F2EFE6] uppercase">
                    {selectedItem.categoryLabel}
                  </span>
                  {selectedIndex !== -1 && (
                    <span className="shrink-0 text-[11px] tracking-[0.2em] whitespace-nowrap text-[#F2EFE6]/45 tabular-nums">
                      {String(selectedIndex + 1).padStart(2, "0")} / {String(navList.length).padStart(2, "0")}
                    </span>
                  )}
                </div>

                <div>
                  <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] leading-[0.95] font-normal tracking-[0.03em] text-[#F2EFE6] uppercase">
                    {caseStudy ? `${caseStudy.name} — Case Study` : selectedItem.title}
                  </h2>
                  <p className="mt-4 max-w-[520px] text-sm leading-relaxed text-[#F2EFE6]/70 md:text-[15px]">
                    {caseStudy ? caseStudy.subtitle : selectedItem.summary}
                  </p>
                </div>

                <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-y border-[#292929] py-6">
                  {(caseStudy
                    ? [
                        ["Client", caseStudy.name],
                        ["Industry", caseStudy.industry],
                        ["Production", caseStudy.production],
                        ["Year", caseStudy.year],
                      ]
                    : [
                        ["Client", selectedItem.client],
                        ["Role", selectedItem.role],
                        ["Location", selectedItem.location],
                        ["Format", selectedItem.cameraSpecs],
                      ]
                  ).map(([label, value]) => (
                    <div key={label} className="min-w-0">
                      <dt className="text-[10px] font-medium tracking-[0.22em] text-[#F2EFE6]/45 uppercase">
                        {label}
                      </dt>
                      <dd className="mt-1.5 text-sm text-[#F2EFE6]">{value}</dd>
                    </div>
                  ))}
                </dl>

                {caseStudy && (
                  <div className="flex flex-col gap-6">
                    {[
                      ["The Brief", caseStudy.brief],
                      ["Our Approach", caseStudy.approach],
                    ].map(([heading, body]) => (
                      <section key={heading}>
                        <h3 className="text-[10px] font-medium tracking-[0.22em] text-[#F2EFE6]/45 uppercase">
                          {heading}
                        </h3>
                        <p className="mt-2 max-w-[560px] text-sm leading-relaxed text-[#F2EFE6]/85 md:text-[15px]">
                          {body}
                        </p>
                      </section>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-[#F2EFE6] px-5 py-2.5 text-xs font-medium tracking-wider text-[#101010] uppercase transition-colors hover:bg-[#4F5D34] hover:text-[#F2EFE6]"
                  >
                    Grow with us
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  {selectedItem.instagramUrl && (
                    <a
                      href={selectedItem.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#292929] px-5 py-2.5 text-xs font-medium tracking-wider text-[#F2EFE6] uppercase transition-colors hover:border-[#4F5D34] hover:bg-[#4F5D34]"
                    >
                      <InstagramIcon className="h-3.5 w-3.5" />
                      View on Instagram
                    </a>
                  )}
                </div>

                {relatedItems.items.length > 0 && (
                  <div className="mt-auto pt-2">
                    <p className="text-[10px] font-medium tracking-[0.22em] text-[#F2EFE6]/45 uppercase">
                      {relatedItems.label}
                    </p>
                    <ul className="mt-3 grid grid-cols-4 gap-2.5">
                      {relatedItems.items.map((rel) => (
                        <li key={rel.id}>
                          <button
                            type="button"
                            onClick={() => setSelectedItem(rel)}
                            aria-label={`Play ${rel.title}`}
                            className="group/rel relative block aspect-[9/16] w-full overflow-hidden rounded-[8px] border border-[#292929] text-left transition-colors hover:border-[#4F5D34]"
                          >
                            <Image
                              src={rel.image}
                              alt={rel.alt}
                              fill
                              sizes="(max-width: 768px) 22vw, 120px"
                              className="object-cover transition-transform duration-500 group-hover/rel:scale-105"
                            />
                            <span
                              aria-hidden="true"
                              className="absolute inset-0 bg-gradient-to-t from-[#101010]/85 via-transparent to-transparent"
                            />
                            <span className="absolute inset-x-2 bottom-2 line-clamp-2 text-[10px] leading-tight text-[#F2EFE6]">
                              {rel.title}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
