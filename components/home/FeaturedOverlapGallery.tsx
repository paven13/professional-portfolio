"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteContent } from "@/data/content";
import { useSmoothScroll } from "../SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export function FeaturedOverlapGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const { reducedMotion } = useSmoothScroll();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".overlap-card-inner");
      cards.forEach((card, index) => {
        if (index === cards.length - 1) return;
        gsap.to(card, {
          scale: 0.94,
          opacity: 0.55,
          ease: "none",
          scrollTrigger: {
            trigger: card.parentElement,
            start: "top 12%",
            end: "bottom 12%",
            scrub: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="featured-work"
      ref={sectionRef}
      data-header-theme="dark"
      aria-label="Featured Cinematography Categories"
      className="relative bg-[#0C0C0C] px-4 pt-6 pb-16 md:px-8 md:pb-24"
    >
      <div className="mx-auto max-w-[1360px]">
        {siteContent.featuredCategories.map((cat, idx) => (
          <div
            key={cat.slug}
            className="sticky top-[84px] mb-10 h-[72vh] min-h-[440px] max-h-[760px] md:top-[92px] md:mb-14 md:h-[82vh]"
            style={{ zIndex: idx + 1 }}
          >
            <Link
              href={`/work?category=${cat.slug}`}
              className="overlap-card-inner group relative block h-full w-full overflow-hidden rounded-[10px] border border-white/10 bg-[#141414] shadow-2xl"
              aria-label={`Explore ${cat.title} projects`}
            >
              <Image
                src={cat.image}
                alt={cat.alt}
                fill
                priority={idx === 0}
                sizes="(max-width: 768px) 94vw, 1360px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />

              {/* Subtle cinematic bottom/top vignette for crisp typography */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/45 transition-opacity duration-500 group-hover:from-black/90"
              />

              {/* Top Metadata Bar */}
              <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 md:p-8">
                <span className="rounded-full border border-white/20 bg-black/45 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.2em] text-white/90 uppercase backdrop-blur-sm">
                  {cat.label}
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/45 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.16em] text-white uppercase backdrop-blur-sm transition-colors duration-300 group-hover:border-[#E59A3C] group-hover:bg-[#E59A3C] group-hover:text-[#0C0C0C]">
                  <span>View Gallery</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>

              {/* Bottom Centered Condensed Title matching reference */}
              <div className="absolute inset-x-0 bottom-0 flex flex-col items-center px-4 pb-6 text-center md:pb-10">
                <h2 className="font-display text-[clamp(3.4rem,10vw,8.4rem)] leading-[0.88] font-normal uppercase text-white transition-transform duration-500 group-hover:-translate-y-1">
                  {cat.title}
                </h2>
                <p className="mt-2 max-w-[560px] text-xs font-normal tracking-wide text-white/75 md:text-sm">
                  {cat.subtitle}
                </p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
