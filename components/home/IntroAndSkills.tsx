"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteContent } from "@/data/content";
import { RollingButton } from "../RollingUI";
import { useSmoothScroll } from "../SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export function IntroAndSkills() {
  const skillsWrapperRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { reducedMotion } = useSmoothScroll();

  useEffect(() => {
    if (reducedMotion || !skillsWrapperRef.current) return;

    const items = siteContent.skillsSection.items;
    const ctx = gsap.context(() => {
      const itemEls = gsap.utils.toArray<HTMLElement>(".skill-rotator-item");

      itemEls.forEach((el, idx) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 62%",
          end: "bottom 38%",
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });

      // Fallback ensure first/last highlight cleanly
      if (items.length === 0) return;
    }, skillsWrapperRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      data-header-theme="dark"
      className="bg-[#0C0C0C] text-white"
    >
      {/* Editorial Intro Paragraph + Pill CTA matching reference */}
      <div className="mx-auto flex max-w-[820px] flex-col items-center px-6 pt-14 pb-20 text-center md:pt-20 md:pb-28">
        <p className="text-[16px] leading-[1.7] font-medium text-[#A3A3A3] md:text-[18px]">
          {siteContent.intro.paragraph}
        </p>
        <div className="mt-9">
          <RollingButton
            href={siteContent.intro.ctaHref}
            label={siteContent.intro.ctaLabel}
          />
        </div>
      </div>

      {/* Scroll-Illuminated Skills List Rotator */}
      <div
        ref={skillsWrapperRef}
        className="relative mx-auto max-w-[1360px] px-4 pt-6 pb-24 md:px-8 md:pb-32"
      >
        <div className="sticky top-24 z-10 mb-8 flex justify-center">
          <span className="rounded-full border border-white/10 bg-[#0C0C0C]/85 px-4 py-1.5 text-[11px] font-medium tracking-[0.28em] text-white/85 uppercase backdrop-blur-sm">
            {siteContent.skillsSection.eyebrow}
          </span>
        </div>

        <div className="skills-fade-mask flex flex-col items-center py-8 text-center">
          {siteContent.skillsSection.items.map((skill, idx) => {
            const isActive = reducedMotion || activeIndex === idx;
            return (
              <div
                key={skill.title}
                onMouseEnter={() => setActiveIndex(idx)}
                className="skill-rotator-item group flex flex-col items-center py-3 md:py-5"
              >
                <h3
                  className={`font-display cursor-default text-[clamp(3.6rem,9.2vw,8.4rem)] leading-[0.9] font-normal uppercase transition-all duration-300 ${
                    isActive
                      ? "text-white opacity-100"
                      : "text-white opacity-15 hover:opacity-65"
                  }`}
                >
                  {skill.title}
                </h3>
                <p
                  className={`mt-1.5 text-xs tracking-wide transition-all duration-300 md:text-sm ${
                    isActive
                      ? "translate-y-0 text-[#E59A3C] opacity-100"
                      : " -translate-y-1 text-[#777777] opacity-0 group-hover:translate-y-0 group-hover:opacity-80"
                  }`}
                >
                  {skill.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
