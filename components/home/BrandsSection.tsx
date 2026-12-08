"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface BrandItem {
  name: string;
  category: string;
  href: string;
  /** One-colour alpha mask in /public/assets/logos — tinted with currentColor */
  logo: string;
  width: number;
  height: number;
  /** Display height in px on desktop (mobile is ~85%) */
  size: number;
}

const BRANDS: BrandItem[] = [
  { name: "TVS", category: "Ad Film & Commercial", href: "/work?category=commercials", logo: "tvs", width: 440, height: 211, size: 58 },
  { name: "Hira", category: "Creative Strategy", href: "/work?category=short-films", logo: "hira", width: 280, height: 320, size: 92 },
  { name: "Rajalakshmi Engineering College", category: "Commercial Film", href: "/work?category=commercials", logo: "rec", width: 297, height: 121, size: 62 },
  { name: "Sarvaa Sweets", category: "Ad Film & Social", href: "/work?category=commercials", logo: "sarvaa-sweets", width: 323, height: 286, size: 88 },
  { name: "Ero Men", category: "Brand Content", href: "/work?category=reels", logo: "ero-men", width: 318, height: 320, size: 92 },
  { name: "CarzSpa", category: "Ad Film & Commercial", href: "/work?category=commercials", logo: "carzspa", width: 341, height: 320, size: 80 },
  { name: "Macaw Fit", category: "Brand Content", href: "/work", logo: "macaw-fit", width: 706, height: 320, size: 72 },
  { name: "House of Kalinga", category: "Editorial & Post", href: "/work", logo: "kalinga", width: 658, height: 201, size: 60 },
];

function BrandLogo({ brand }: { brand: BrandItem }) {
  const url = `url(/assets/logos/${brand.logo}.webp)`;
  return (
    <span
      role="img"
      aria-label={`${brand.name} logo`}
      className="block h-[calc(var(--logo-h)*0.85)] max-w-[220px] bg-current md:h-[var(--logo-h)] md:max-w-[250px]"
      style={
        {
          "--logo-h": `${brand.size}px`,
          aspectRatio: `${brand.width} / ${brand.height}`,
          maskImage: url,
          WebkitMaskImage: url,
          maskSize: "contain",
          WebkitMaskSize: "contain",
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
          maskPosition: "center",
          WebkitMaskPosition: "center",
        } as React.CSSProperties
      }
    />
  );
}

export function BrandsSection() {
  const rowOne = BRANDS;
  const rowTwo = [...BRANDS.slice(4), ...BRANDS.slice(0, 4)];

  const rows = [
    { id: "brands-row-1", items: rowOne, direction: "left" as const, duration: "44s" },
    { id: "brands-row-2", items: rowTwo, direction: "right" as const, duration: "50s" },
  ];

  return (
    <section
      data-header-theme="light"
      aria-label="Brands We've Created With"
      className="overflow-hidden bg-[#F2EFE6] py-20 text-[#101010] md:py-28"
    >
      <div className="mx-auto mb-12 flex max-w-[1360px] flex-col items-center px-6 text-center">
        <p className="text-[11px] font-semibold tracking-[0.28em] text-[#4F5D34] uppercase">
          BRANDS WE&apos;VE CREATED WITH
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
                {doubled.map((brand, idx) => (
                  <Link
                    key={`${row.id}-${brand.name}-${idx}`}
                    href={brand.href}
                    className="group relative mx-2.5 flex h-[136px] w-[260px] shrink-0 flex-col items-center justify-center rounded-[12px] border border-[#101010]/10 bg-[#101010]/[0.025] px-6 text-[#101010]/85 transition-all duration-300 hover:border-[#4F5D34] hover:bg-[#101010]/[0.05] hover:text-[#101010] sm:w-[300px] md:mx-3 md:h-[152px] md:w-[330px]"
                  >
                    <div className="transition-transform duration-300 group-hover:-translate-y-1.5">
                      <BrandLogo brand={brand} />
                    </div>
                    <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-medium tracking-[0.2em] text-[#4F5D34] uppercase opacity-0 transition-all duration-300 group-hover:opacity-100">
                      <span>{brand.category}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </span>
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
