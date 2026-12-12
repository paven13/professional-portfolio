"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import gsap from "gsap";
import { siteContent } from "@/data/content";
import { RollingText } from "../RollingUI";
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
      className="relative flex min-h-[100svh] flex-col justify-between bg-[#101010] px-5 pt-28 pb-8 text-[#F2EFE6] md:px-10 md:pb-10"
    >
      {/* Top spacer to keep wordmark optically centered */}
      <div className="h-4" aria-hidden="true" />

      {/* Center Lockup */}
      <div className="mx-auto flex w-full max-w-[1360px] flex-col items-center text-center">
        <div className="hero-stagger mb-5">
          <Link
            href={siteContent.hero.cta.href}
            className="rolling-trigger inline-flex items-center gap-2 rounded-full bg-[#4F5D34] px-6 py-2.5 text-xs font-semibold tracking-[0.2em] text-[#F2EFE6] uppercase transition-colors hover:bg-[#617340] md:text-[13px]"
          >
            <RollingText label={siteContent.hero.cta.label} />
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <h1 className="hero-stagger font-display select-none text-[clamp(4.2rem,14vw,12rem)] leading-[0.88] font-normal uppercase tracking-[0.04em] text-[#F2EFE6]">
          <StretchDisplayText text={siteContent.hero.wordmark} />
        </h1>

        <div className="hero-stagger mt-6 max-w-[680px] space-y-1.5 text-[13px] font-normal tracking-[0.12em] text-[#F2EFE6]/65 uppercase md:mt-8 md:text-[15px]">
          {siteContent.hero.taglineLines.map((line) => (
            <p key={line} className="text-balance">{line}</p>
          ))}
        </div>
      </div>

      {/* Bottom Hero Footer Cue matching reference */}
      <div className="hero-stagger mx-auto flex w-full max-w-[1440px] items-center justify-between pt-8 text-[13px] font-medium text-[#F2EFE6]/85">
        <button
          type="button"
          onClick={() => scrollToElement("#featured-work")}
          className="group inline-flex items-center gap-2.5 transition-colors hover:text-[#F2EFE6]"
          aria-label="Scroll to featured projects"
        >
          <ChevronDown
            className="h-4 w-4 text-[#4F5D34] transition-transform duration-300 group-hover:translate-y-1"
            aria-hidden="true"
          />
          <span className="hidden sm:inline">{siteContent.hero.scrollCue}</span>
        </button>

        <button
          type="button"
          onClick={() => scrollToElement("#featured-work")}
          className="tracking-wide text-[#F2EFE6]/85 transition-colors hover:text-[#F2EFE6]"
        >
          {siteContent.hero.rightCue}
        </button>
      </div>
    </section>
  );
}
