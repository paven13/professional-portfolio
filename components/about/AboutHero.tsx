"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const HERO_NAME = "ARRSHAN";

export function AboutHero({ hasCutout = false }: { hasCutout?: boolean }) {
  const heroRef = useRef<HTMLElement>(null);
  const [cutoutMissing, setCutoutMissing] = useState(!hasCutout);
  const [localTime, setLocalTime] = useState("23:40 IST");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
          timeZone: "Asia/Kolkata",
        }).format(new Date());
        setLocalTime(`${formatted} IST`);
      } catch {
        setLocalTime("IST");
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(id);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Text moves slower than the subject cutout for subtle parallax depth
  const textY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const subjectY = useTransform(scrollYProgress, [0, 1], [0, 96]);

  return (
    <section
      ref={heroRef}
      data-header-theme="dark"
      aria-label="Founder & Studio Hero"
      className="relative flex h-[100svh] min-h-[680px] w-full flex-col justify-between overflow-hidden bg-[#4F5D34] text-[#F2EFE6]"
    >
      {/* Inset 1px Ivory/30% Editorial Frame (cleared below 84px global header) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[96px] right-[4%] bottom-[5%] left-[4%] z-30 border border-[#F2EFE6]/30 md:top-[100px] md:right-[5%] md:bottom-[5%] md:left-[5%]"
      >
        {/* Top-right Frame Meta (hidden on mobile) */}
        <div className="hidden items-center gap-4 text-[10px] font-medium tracking-[0.22em] text-[#F2EFE6]/85 uppercase md:absolute md:top-5 md:right-5 md:flex">
          <span>Erode / Coimbatore</span>
          <span aria-hidden="true" className="text-[#F2EFE6]/40">
            •
          </span>
          <span>{localTime}</span>
        </div>

        {/* Bottom-right Frame Meta (hidden on mobile) */}
        <div className="hidden text-[10px] font-medium tracking-[0.22em] text-[#F2EFE6]/85 uppercase md:absolute md:right-5 md:bottom-4 md:block">
          Founder, VARVIZ Studio
        </div>
      </div>

      {/* Layer 1 (z-10): Giant Edge-Cropped Editorial Typography */}
      <motion.div
        style={{ y: textY }}
        className="pointer-events-none absolute inset-x-0 bottom-[-0.08em] z-10 flex items-baseline justify-center overflow-hidden px-2 select-none md:bottom-[-0.1em]"
      >
        <h1
          aria-label={HERO_NAME}
          className="font-display flex items-baseline justify-center text-[clamp(4.8rem,23vw,22rem)] leading-[0.78] font-normal tracking-[0.02em] text-[#F2EFE6] uppercase"
        >
          {Array.from(HERO_NAME).map((char, idx) => (
            <motion.span
              key={`${idx}-${char}`}
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.045,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block"
            >
              {char}
            </motion.span>
          ))}
        </h1>
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="ml-2 self-start pt-2 text-[clamp(0.75rem,1.4vw,1.1rem)] font-medium tracking-[0.12em] text-[#F2EFE6] md:ml-3 md:pt-4"
        >
          (Founder)
        </motion.span>
      </motion.div>

      {/* Layer 2 (z-20): Subject Cutout Silhouette Overlapping Top of Giant Text */}
      <motion.div
        style={{ y: subjectY }}
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute right-[4%] bottom-0 z-20 flex h-[70%] w-[78%] items-end justify-center md:right-[14%] md:h-[82%] md:w-[44%]"
      >
        {!cutoutMissing ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src="/arrshan-cutout.png"
            alt="Arrshan — Founder of VARVIZ Studio silhouette"
            onError={() => setCutoutMissing(true)}
            className="h-full w-auto max-w-full object-contain object-bottom brightness-[0.82] contrast-[1.08]"
          />
        ) : (
          /* Clean silhouette fallback when /public/arrshan-cutout.png is not yet provided */
          <svg
            viewBox="0 0 420 560"
            className="h-full w-auto max-w-full text-[#101010]"
            fill="currentColor"
            aria-label="Placeholder silhouette — add /public/arrshan-cutout.png"
          >
            <path d="M210 56c-46 0-80 34-80 82 0 34 15 62 36 78-1 14-5 24-12 31-52 22-96 68-108 134L32 560h356l-14-179c-12-66-56-112-108-134-7-7-11-17-12-31 21-16 36-44 36-78 0-48-34-82-80-82z" />
          </svg>
        )}
      </motion.div>

      {/* Layer 3 (z-30): Left Mid-Height Intro Text */}
      <div className="relative z-30 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-[8%] pb-44 md:justify-center md:px-[8%] md:pb-16">
        <div className="max-w-[440px]">
          <p className="text-base leading-[1.45] font-medium text-[#F2EFE6] md:text-xl">
            Founded by Arrshan — Entrepreneur &amp; Cinematographer based in
            Erode &amp; Coimbatore, Tamil Nadu, building brands through content.
          </p>
        </div>
      </div>
    </section>
  );
}
