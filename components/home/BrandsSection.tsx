"use client";

import React from "react";
import Image from "next/image";

interface BrandItem {
  name: string;
  /** Full-colour WebP in /public/assets/logos */
  logo: string;
  /** The logo's own background colour, used for its card */
  bg: string;
  width: number;
  height: number;
  /** Display height in px on desktop (mobile is ~85%) */
  size: number;
}

const BRANDS: BrandItem[] = [
  { name: "TVS", logo: "tvs", bg: "#ffffff", width: 440, height: 211, size: 58 },
  { name: "Hira", logo: "hira", bg: "#0b2a1e", width: 280, height: 320, size: 92 },
  { name: "Rajalakshmi Engineering College", logo: "rec", bg: "#ffffff", width: 297, height: 121, size: 62 },
  { name: "Sarvaa Sweets", logo: "sarvaa-sweets", bg: "#ffffff", width: 323, height: 286, size: 88 },
  { name: "Ero Men", logo: "ero-men", bg: "#0b0a0a", width: 318, height: 320, size: 92 },
  { name: "CarzSpa", logo: "carzspa", bg: "#000000", width: 341, height: 320, size: 80 },
  { name: "Macaw Fit", logo: "macaw-fit", bg: "#ffffff", width: 706, height: 320, size: 72 },
  { name: "House of Kalinga", logo: "kalinga", bg: "#220e0f", width: 658, height: 201, size: 60 },
  { name: "Adaiyaar Kal Meen Roast", logo: "adaiyaar", bg: "#000000", width: 255, height: 118, size: 84 },
  { name: "Dukes The Bar", logo: "dukes", bg: "#ffffff", width: 409, height: 318, size: 96 },
  { name: "Planet B", logo: "planet-b", bg: "#000000", width: 240, height: 174, size: 104 },
  { name: "The Envoy", logo: "envoy", bg: "#ffffff", width: 328, height: 328, size: 120 },
  { name: "Rajesh Jewellery Mart", logo: "rajesh", bg: "#ffffff", width: 353, height: 450, size: 122 },
];

function BrandLogo({ brand }: { brand: BrandItem }) {
  return (
    <Image
      src={`/assets/logos/${brand.logo}.webp`}
      alt={`${brand.name} logo`}
      unoptimized
      loading="eager"
      width={brand.width}
      height={brand.height}
      className="h-[calc(var(--logo-h)*0.85)] w-auto max-w-[220px] object-contain md:h-[var(--logo-h)] md:max-w-[250px]"
      style={{ "--logo-h": `${brand.size}px` } as React.CSSProperties}
    />
  );
}

export function BrandsSection() {
  const half = Math.ceil(BRANDS.length / 2);
  const rowOne = BRANDS;
  const rowTwo = [...BRANDS.slice(half), ...BRANDS.slice(0, half)];

  const rows = [
    { id: "brands-row-1", items: rowOne, direction: "left" as const, duration: "72s" },
    { id: "brands-row-2", items: rowTwo, direction: "right" as const, duration: "82s" },
  ];

  return (
    <section
      data-header-theme="light"
      aria-label="Brands We've Collaborated With"
      className="overflow-hidden bg-[#F2EFE6] py-20 text-[#101010] md:py-28"
    >
      <div data-reveal className="mx-auto mb-12 flex max-w-[1360px] flex-col items-center px-6 text-center">
        <p className="text-[11px] font-semibold tracking-[0.28em] text-[#4F5D34] uppercase">
          BRANDS WE&apos;VE COLLABORATED WITH
        </p>
      </div>

      <div className="flex flex-col gap-5 md:gap-6">
        {rows.map((row) => {
          const doubled = [...row.items, ...row.items];
          return (
            <div key={row.id} data-reveal className="marquee-row overflow-hidden">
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
                  <div
                    key={`${row.id}-${brand.name}-${idx}`}
                    style={{ backgroundColor: brand.bg }}
                    className="mx-2.5 flex h-[136px] w-[260px] shrink-0 items-center justify-center rounded-[12px] border border-[#101010]/10 px-6 sm:w-[300px] md:mx-3 md:h-[152px] md:w-[330px]"
                  >
                    <BrandLogo brand={brand} />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
}
