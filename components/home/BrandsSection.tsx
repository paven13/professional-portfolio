"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface BrandItem {
  name: string;
  category: string;
  href: string;
  logo: React.ReactNode;
}

const BRANDS: BrandItem[] = [
  {
    name: "TVS",
    category: "Ad Film & Commercial",
    href: "/work?category=commercials",
    logo: (
      <svg
        viewBox="0 0 160 48"
        className="h-9 w-auto fill-current"
        aria-label="TVS"
      >
        <path d="M18 33c4-7 10-12 18-13-3 3-5 6-5 9 4-4 9-6 14-5-5 3-8 6-9 9H18z" />
        <text
          x="56"
          y="33"
          fontFamily="var(--font-syne), sans-serif"
          fontWeight="800"
          fontSize="26"
          letterSpacing="0.06em"
        >
          TVS
        </text>
      </svg>
    ),
  },
  {
    name: "HIRA",
    category: "Creative Strategy",
    href: "/work?category=short-films",
    logo: (
      <svg
        viewBox="0 0 160 48"
        className="h-9 w-auto fill-current"
        aria-label="HIRA"
      >
        <polygon
          points="24,10 36,24 24,38 12,24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
        />
        <circle cx="24" cy="24" r="3" />
        <text
          x="48"
          y="32"
          fontFamily="var(--font-syne), sans-serif"
          fontWeight="700"
          fontSize="24"
          letterSpacing="0.14em"
        >
          HIRA
        </text>
      </svg>
    ),
  },
  {
    name: "REC",
    category: "Commercial Film",
    href: "/work?category=commercials",
    logo: (
      <svg
        viewBox="0 0 150 48"
        className="h-9 w-auto fill-current"
        aria-label="REC"
      >
        <rect
          x="14"
          y="13"
          width="22"
          height="22"
          rx="4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
        />
        <circle cx="25" cy="24" r="4.5" />
        <text
          x="46"
          y="32"
          fontFamily="var(--font-syne), sans-serif"
          fontWeight="800"
          fontSize="24"
          letterSpacing="0.1em"
        >
          REC
        </text>
      </svg>
    ),
  },
  {
    name: "SARVA SWEETS",
    category: "Ad Film & Social",
    href: "/work?category=commercials",
    logo: (
      <svg
        viewBox="0 0 240 48"
        className="h-9 w-auto fill-current"
        aria-label="Sarva Sweets"
      >
        <path
          d="M22 33c0-8 5-15 10-18 5 3 10 10 10 18H22z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <text
          x="52"
          y="31"
          fontFamily="var(--font-syne), sans-serif"
          fontWeight="700"
          fontSize="18"
          letterSpacing="0.08em"
        >
          SARVA SWEETS
        </text>
      </svg>
    ),
  },
  {
    name: "ERO MEN",
    category: "Brand Content",
    href: "/work?category=reels",
    logo: (
      <svg
        viewBox="0 0 200 48"
        className="h-9 w-auto fill-current"
        aria-label="Ero Men"
      >
        <path
          d="M16 14l10 20 10-20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x="48"
          y="31"
          fontFamily="var(--font-syne), sans-serif"
          fontWeight="700"
          fontSize="20"
          letterSpacing="0.12em"
        >
          ERO MEN
        </text>
      </svg>
    ),
  },
  {
    name: "CarzSpa",
    category: "Ad Film & Commercial",
    href: "/work?category=commercials",
    logo: (
      <svg
        viewBox="0 0 190 48"
        className="h-9 w-auto fill-current"
        aria-label="CarzSpa"
      >
        <path
          d="M12 29c10-11 26-14 40-10"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <text
          x="58"
          y="31"
          fontFamily="var(--font-jakarta), sans-serif"
          fontWeight="700"
          fontSize="22"
          letterSpacing="0.02em"
        >
          CarzSpa
        </text>
      </svg>
    ),
  },
];

export function BrandsSection() {
  const rowOne = BRANDS;
  const rowTwo = [...BRANDS.slice(3), ...BRANDS.slice(0, 3)];

  const rows = [
    { id: "brands-row-1", items: rowOne, direction: "left" as const, duration: "34s" },
    { id: "brands-row-2", items: rowTwo, direction: "right" as const, duration: "38s" },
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
                      {brand.logo}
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

      <p className="mt-10 px-6 text-center text-xs text-[#292929]/65">
        Illustrative placement — replace with approved original client logos.
      </p>
    </section>
  );
}
