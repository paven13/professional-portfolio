"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { siteContent } from "@/data/content";

export function StillsMarquee() {
  const rowOne = siteContent.marqueeStills.slice(0, 5);
  const rowTwo = siteContent.marqueeStills.slice(5, 10);
  const rowThree = [
    ...siteContent.marqueeStills.slice(2, 5),
    ...siteContent.marqueeStills.slice(0, 2),
  ];

  const rows = [
    { id: "row-1", items: rowOne, direction: "left" as const, duration: "36s" },
    { id: "row-2", items: rowTwo, direction: "right" as const, duration: "42s" },
    { id: "row-3", items: rowThree, direction: "left" as const, duration: "40s" },
  ];

  return (
    <section
      data-header-theme="light"
      aria-label="Selected Cinema Stills Gallery"
      className="overflow-hidden bg-white py-20 text-[#0C0C0C] md:py-28"
    >
      <div className="mx-auto mb-12 flex max-w-[1360px] flex-col items-center px-6 text-center">
        <p className="text-[11px] font-semibold tracking-[0.28em] text-[#E59A3C] uppercase">
          SELECTED STILLS &amp; FRAMES
        </p>
        <h2 className="font-display mt-2 text-[52px] leading-[0.9] uppercase text-[#0C0C0C] md:text-[74px]">
          CAPTURED ON SET
        </h2>
        <p className="mt-2 text-xs font-medium tracking-wide text-[#555555] md:text-sm">
          Hover any frame to pause • Click to explore full gallery
        </p>
      </div>

      <div className="flex flex-col gap-5 md:gap-6">
        {rows.map((row) => {
          const doubled = [...row.items, ...row.items];
          return (
            <div key={row.id} className="marquee-row overflow-hidden">
              <div
                className={
                  row.direction === "left"
                    ? "marquee-track-left"
                    : "marquee-track-right"
                }
                style={
                  { "--marquee-duration": row.duration } as React.CSSProperties
                }
              >
                {doubled.map((still, idx) => (
                  <Link
                    key={`${row.id}-${still.id}-${idx}`}
                    href={`/work?category=${still.category}`}
                    className="group relative mx-2.5 block h-[220px] w-[260px] shrink-0 overflow-hidden rounded-[12px] border border-black/10 bg-[#F3F3F3] sm:h-[260px] sm:w-[320px] md:mx-3 md:h-[300px] md:w-[360px]"
                  >
                    <Image
                      src={still.src}
                      alt={still.alt}
                      fill
                      sizes="(max-width: 768px) 260px, 360px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/75 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="text-xs font-medium tracking-wide text-white">
                        {still.caption}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
