"use client";

import React, { useEffect, useRef, useState } from "react";
import { siteContent } from "@/data/content";

const { eyebrow, title, steps } = siteContent.processSection;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Process — one large number that rolls over as each step passes the middle of the screen.
 */
export function ProcessSection() {
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const items = Array.from(listRef.current?.children ?? []);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(items.indexOf(entry.target));
        }
      },
      // a zero-height band across the middle of the viewport
      { rootMargin: "-50% 0px -50% 0px" }
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="process"
      data-header-theme="dark"
      aria-labelledby="process-title"
      className="bg-[#101010] px-5 text-[#F2EFE6] md:px-10"
    >
      <div className="mx-auto max-w-[1240px] md:grid md:grid-cols-[5fr_7fr] md:gap-16">
        <div className="pt-28 md:sticky md:top-0 md:flex md:h-[100svh] md:flex-col md:justify-center md:self-start md:pt-0">
          <p className="text-[11px] font-medium tracking-[0.34em] text-[#F2EFE6]/55 uppercase">
            {eyebrow}
          </p>
          <h1
            id="process-title"
            className="font-display mt-3 max-w-[420px] text-[clamp(2.4rem,4.6vw,4rem)] leading-[0.98] font-normal tracking-[0.03em] text-balance uppercase"
          >
            {title}
          </h1>

          <div aria-hidden="true" className="mt-10 hidden md:block">
            <div className="font-display h-[1em] overflow-hidden text-[clamp(9rem,17vw,15rem)] leading-none text-[#617340]">
              <div
                className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                style={{ transform: `translateY(-${active}em)` }}
              >
                {steps.map((step, i) => (
                  <span key={step.title} className="block h-[1em]">
                    {pad(i + 1)}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-6 flex gap-2">
              {steps.map((step, i) => (
                <span
                  key={step.title}
                  className={`h-[2px] w-8 transition-colors duration-500 ${
                    i <= active ? "bg-[#617340]" : "bg-[#F2EFE6]/15"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <ol ref={listRef} className="py-14 md:py-[32svh]">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className={`flex gap-5 py-7 transition-opacity duration-500 md:min-h-[34svh] md:items-center md:py-0 ${
                i === active ? "" : "md:opacity-25"
              }`}
            >
              <span className="font-display w-8 shrink-0 text-xl text-[#617340] md:hidden">
                {pad(i + 1)}
              </span>
              <div>
                <span
                  aria-hidden="true"
                  className={`mb-6 hidden h-px bg-[#F2EFE6] transition-all duration-700 md:block ${
                    i === active ? "w-20" : "w-6"
                  }`}
                />
                <h3 className="font-display text-[clamp(1.7rem,3.2vw,2.8rem)] leading-[1.04] font-normal tracking-[0.03em] uppercase">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-[440px] text-sm leading-relaxed text-[#F2EFE6]/65 md:text-base">
                  {step.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
