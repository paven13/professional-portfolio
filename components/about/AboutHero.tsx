"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { siteContent } from "@/data/content";

const HERO_NAME = siteContent.about.headline;
const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Studio hero — monochrome editorial poster.
 * The founder cutout rises behind the giant name: head above the letters, torso tucked behind them.
 */
export function AboutHero({ hasCutout = false }: { hasCutout?: boolean }) {
  const heroRef = useRef<HTMLElement>(null);
  const [cutoutMissing, setCutoutMissing] = useState(!hasCutout);
  const [localTime, setLocalTime] = useState("IST");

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
  // Subject drifts slower than the name for gentle parallax depth
  const subjectY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const nameY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={heroRef}
      data-header-theme="dark"
      aria-label="Arrshan — Founder of VARVIZ Studio"
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-[#161616] text-[#F2EFE6]"
    >
      {/* Soft studio backdrop light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_50%_42%,#3a3a3a_0%,#232323_45%,#141414_100%)]"
      />

      {/* Top meta row */}
      <motion.div
        style={{ opacity: fade }}
        className="absolute inset-x-0 top-[104px] z-30 mx-auto flex max-w-[1440px] items-center justify-between px-5 text-[10px] font-medium tracking-[0.28em] text-[#F2EFE6]/70 uppercase md:top-[118px] md:px-10 md:text-[11px]"
      >
        <span>Founder • VARVIZ Studio</span>
        <span className="hidden md:inline">
          {siteContent.about.location}
          <span className="mx-2 text-[#F2EFE6]/35">•</span>
          {localTime}
        </span>
      </motion.div>

      {/* Short founder bio — left column on desktop, under the meta row on mobile */}
      <motion.div
        style={{ opacity: fade }}
        className="absolute inset-x-0 top-[132px] z-30 mx-auto max-w-[1440px] px-5 md:top-[30%] md:px-10"
      >
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
          className="max-w-[330px] text-[13px] leading-[1.65] text-[#F2EFE6]/75 md:max-w-[340px] md:text-[15px] lg:max-w-[380px]"
        >
          {siteContent.about.heroBio}
        </motion.p>
      </motion.div>

      {/* Layer 1 (z-10): founder cutout, monochrome */}
      <motion.div
        style={{ y: subjectY }}
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: EASE }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex h-[66%] items-end justify-center md:h-[92%]"
      >
        {!cutoutMissing ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src="/arrshan-cutout.webp"
            alt="Arrshan — Founder of VARVIZ Studio"
            onError={() => setCutoutMissing(true)}
            className="h-full w-auto max-w-none object-contain md:translate-x-[6%] object-bottom brightness-[0.92] contrast-[1.12] grayscale"
          />
        ) : (
          <svg
            viewBox="0 0 420 560"
            className="h-full w-auto text-[#0c0c0c]"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M210 56c-46 0-80 34-80 82 0 34 15 62 36 78-1 14-5 24-12 31-52 22-96 68-108 134L32 560h356l-14-179c-12-66-56-112-108-134-7-7-11-17-12-31 21-16 36-44 36-78 0-48-34-82-80-82z" />
          </svg>
        )}
      </motion.div>

      {/* Bottom fade so the torso melts into the page */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[22%] bg-gradient-to-t from-[#161616] to-transparent"
      />

      {/* Layer 2 (z-20): giant name across the chest */}
      <motion.div
        style={{ y: nameY }}
        className="pointer-events-none absolute inset-x-0 top-[64%] z-20 flex justify-center select-none md:top-[58%]"
      >
        <h1
          aria-label={HERO_NAME}
          className="font-display flex text-[clamp(5.5rem,24vw,18rem)] leading-[0.8] font-normal tracking-[0.01em] text-[#F2EFE6] uppercase drop-shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
        >
          {Array.from(HERO_NAME).map((char, idx) => (
            <motion.span
              key={`${idx}-${char}`}
              aria-hidden="true"
              initial={{ y: "40%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.25 + idx * 0.05, ease: EASE }}
              className="inline-block"
            >
              {char}
            </motion.span>
          ))}
        </h1>
      </motion.div>

      {/* Layer 3 (z-30): tagline */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8, ease: EASE }}
        className="absolute inset-x-0 bottom-[5%] z-30 flex flex-col items-center gap-3 md:bottom-[4%] text-center"
      >
        <span aria-hidden="true" className="h-px w-14 bg-[#F2EFE6]/70" />
        <p className="max-w-[260px] text-[11px] leading-[2] font-medium tracking-[0.5em] text-[#F2EFE6] uppercase md:max-w-none md:text-[13px]">
          {siteContent.about.tagline}
        </p>
      </motion.div>
    </section>
  );
}
