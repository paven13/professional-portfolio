"use client";

import React, { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import gsap from "gsap";
import { siteContent } from "@/data/content";
import { StretchDisplayText } from "../StretchDisplayText";
import { useSmoothScroll } from "../SmoothScrollProvider";

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollToElement, reducedMotion } = useSmoothScroll();

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={containerRef}
      data-header-theme="dark"
      className="relative flex min-h-[100svh] flex-col justify-between bg-[#0C0C0C] px-5 pt-28 pb-8 text-white md:px-10 md:pb-10"
    >
      {/* Top spacer to keep wordmark optically centered */}
      <div className="h-4" aria-hidden="true" />

      {/* Center Lockup */}
      <div className="mx-auto flex w-full max-w-[1360px] flex-col items-center text-center">
        <p className="hero-stagger mb-3 text-[11px] font-medium tracking-[0.34em] text-[#E59A3C] uppercase md:text-xs">
          {siteContent.hero.subTagline}
        </p>

        <h1 className="hero-stagger font-display select-none text-[clamp(6.2rem,24vw,20.5rem)] leading-[0.86] font-normal uppercase tracking-[0.02em] text-white">
          <StretchDisplayText text={siteContent.hero.wordmark} />
        </h1>

        <div className="hero-stagger mt-6 max-w-[680px] space-y-1.5 text-[13px] font-normal tracking-[0.12em] text-[#A8A8A8] uppercase md:mt-8 md:text-[15px]">
          {siteContent.hero.taglineLines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </div>

      {/* Bottom Hero Footer Cue matching reference */}
      <div className="hero-stagger mx-auto flex w-full max-w-[1440px] items-center justify-between pt-8 text-[13px] font-medium text-white/85">
        <button
          type="button"
          onClick={() => scrollToElement("#featured-work")}
          className="group inline-flex items-center gap-2.5 transition-colors hover:text-[#E59A3C]"
          aria-label="Scroll to featured projects"
        >
          <ChevronDown
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-1"
            aria-hidden="true"
          />
          <span className="hidden sm:inline">{siteContent.hero.scrollCue}</span>
        </button>

        <button
          type="button"
          onClick={() => scrollToElement("#featured-work")}
          className="tracking-wide text-white/85 transition-colors hover:text-[#E59A3C]"
        >
          {siteContent.hero.rightCue}
        </button>
      </div>
    </section>
  );
}
