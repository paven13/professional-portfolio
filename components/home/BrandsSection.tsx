"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface BrandItem {
  name: string;
  category: string;
  href: string;
  /** Full-colour transparent WebP in /public/assets/logos */
  logo: string;
  /** The logo's own background colour, used for its card */
  bg: string;
  width: number;
  height: number;
  /** Display height in px on desktop (mobile is ~85%) */
  size: number;
}

const BRANDS: BrandItem[] = [
  { name: "TVS", category: "Ad Film & Commercial", href: "/work?category=tvs", logo: "tvs", bg: "#ffffff", width: 440, height: 211, size: 58 },
  { name: "Hira", category: "Creative Strategy", href: "/work?category=hira", logo: "hira", bg: "#0b2a1e", width: 280, height: 320, size: 92 },
  { name: "Rajalakshmi Engineering College", category: "Commercial Film", href: "/work?category=rec", logo: "rec", bg: "#ffffff", width: 297, height: 121, size: 62 },
  { name: "Sarvaa Sweets", category: "Ad Film & Social", href: "/work?category=sarvaa", logo: "sarvaa-sweets", bg: "#ffffff", width: 323, height: 286, size: 88 },
  { name: "Ero Men", category: "Brand Content", href: "/work?category=ero-men", logo: "ero-men", bg: "#0b0a0a", width: 318, height: 320, size: 92 },
  { name: "CarzSpa", category: "Ad Film & Commercial", href: "/work?category=carzspa", logo: "carzspa", bg: "#000000", width: 341, height: 320, size: 80 },
  { name: "Macaw Fit", category: "Brand Content", href: "/work?category=macaw-fit", logo: "macaw-fit", bg: "#ffffff", width: 706, height: 320, size: 72 },
  { name: "House of Kalinga", category: "Editorial & Post", href: "/work?category=kalinga", logo: "kalinga", bg: "#220e0f", width: 658, height: 201, size: 60 },
];

function BrandLogo({ brand }: { brand: BrandItem }) {
  return (
    <Image
      src={`/assets/logos/${brand.logo}.webp`}
      alt={`${brand.name} logo`}
      width={brand.width}
      height={brand.height}
      className="h-[calc(var(--logo-h)*0.85)] w-auto max-w-[220px] object-contain md:h-[var(--logo-h)] md:max-w-[250px]"
      style={{ "--logo-h": `${brand.size}px` } as React.CSSProperties}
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
      aria-label="Brands We've Collaborated With"
      className="overflow-hidden bg-[#F2EFE6] py-20 text-[#101010] md:py-28"
    >
      <div className="mx-auto mb-12 flex max-w-[1360px] flex-col items-center px-6 text-center">
        <p className="text-[11px] font-semibold tracking-[0.28em] text-[#4F5D34] uppercase">
          BRANDS WE&apos;VE COLLABORATED WITH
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
                    style={{ backgroundColor: brand.bg }}
                    className="group relative mx-2.5 flex h-[136px] w-[260px] shrink-0 flex-col items-center justify-center rounded-[12px] border border-[#101010]/10 px-6 transition-colors duration-300 hover:border-[#4F5D34] sm:w-[300px] md:mx-3 md:h-[152px] md:w-[330px]"
                  >
                    <div className="transition-transform duration-300 group-hover:-translate-y-1.5">
                      <BrandLogo brand={brand} />
                    </div>
                    <span className={`mt-2 inline-flex items-center gap-1 text-[10px] font-medium tracking-[0.2em] uppercase opacity-0 transition-all duration-300 group-hover:opacity-100 ${brand.bg === "#ffffff" ? "text-[#4F5D34]" : "text-[#F2EFE6]"}`}>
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
