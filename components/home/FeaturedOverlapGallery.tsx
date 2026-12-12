"use client";

import React, { useCallback, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteContent } from "@/data/content";
import { useSmoothScroll } from "../SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export function FeaturedOverlapGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const { reducedMotion } = useSmoothScroll();
  const categories = siteContent.featuredCategories;

  // Only the clips of cards actually on screen play; the rest stay on their poster
  const syncVideos = useCallback(() => {
    const links = Array.from(
      sectionRef.current?.querySelectorAll<HTMLElement>(".overlap-card-inner") ?? []
    );
    const rects = links.map((el) => el.getBoundingClientRect());
    // start downloading a card's clips (and the next card's) before they are needed
    const preload = (link?: HTMLElement) =>
      link?.querySelectorAll("video").forEach((video) => {
        if (video.preload === "auto" || !video.offsetParent) return;
        video.preload = "auto";
        if (video.paused && video.readyState === 0) video.load();
      });
    links.forEach((link, i) => {
      const r = rects[i];
      const next = rects[i + 1];
      const onScreen =
        r.top < window.innerHeight && r.bottom > 0 && r.left < window.innerWidth;
      const covered =
        !!next &&
        next.left <= r.left + 1 &&
        next.top <= r.top + 1 &&
        next.bottom >= r.bottom - 1;
      const near =
        r.top < window.innerHeight * 2 &&
        r.bottom > -window.innerHeight &&
        r.left < window.innerWidth;
      if (near && !covered) {
        preload(link);
        preload(links[i + 1]);
      }
      link.querySelectorAll("video").forEach((video) => {
        // offsetParent is null for the side panels hidden on mobile
        if (onScreen && !covered && video.offsetParent) {
          if (video.paused) video.play().catch(() => {});
        } else if (!video.paused) {
          video.pause();
        }
      });
    });
  }, []);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const wrappers = gsap.utils.toArray<HTMLElement>(".overlap-card-wrapper");
      const inners = gsap.utils.toArray<HTMLElement>(".overlap-card-inner");
      if (wrappers.length <= 1) return;

      gsap.set(wrappers.slice(1), { xPercent: 115 });

      const tl = gsap.timeline({
        onUpdate: syncVideos,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          // Lenis already smooths the scroll; a second delay here makes the cards trail it
          scrub: true,
        },
      });

      for (let i = 1; i < wrappers.length; i++) {
        tl.to(
          wrappers[i],
          {
            xPercent: 0,
            ease: "none",
            duration: 1,
          },
          i - 1
        );
        tl.to(
          inners[i - 1],
          {
            scale: 0.94,
            opacity: 0.55,
            ease: "none",
            duration: 1,
          },
          i - 1
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, syncVideos]);

  // runs after the effect above, once the waiting cards have been moved aside
  useEffect(() => {
    if (reducedMotion) return;
    syncVideos();
    window.addEventListener("scroll", syncVideos, { passive: true });
    window.addEventListener("resize", syncVideos);
    return () => {
      window.removeEventListener("scroll", syncVideos);
      window.removeEventListener("resize", syncVideos);
    };
  }, [reducedMotion, syncVideos]);

  return (
    <section
      id="featured-work"
      ref={sectionRef}
      data-header-theme="dark"
      aria-label="Featured Cinematography Categories"
      className="relative bg-[#101010]"
      style={
        !reducedMotion
          ? { height: `${categories.length * 90}vh` }
          : undefined
      }
    >
      <div
        className={
          reducedMotion
            ? "mx-auto flex max-w-[1360px] flex-col gap-10 px-4 py-16 md:px-8"
            : "sticky top-[84px] flex h-[calc(100svh-84px)] items-center justify-center overflow-hidden px-4 md:px-8"
        }
      >
        <div
          className={
            reducedMotion
              ? "flex w-full flex-col gap-10"
              : "relative h-[72vh] min-h-[440px] max-h-[760px] w-full max-w-[1360px]"
          }
        >
          {categories.map((cat, idx) => (
            <div
              key={cat.slug}
              className={
                reducedMotion
                  ? "h-[72vh] min-h-[440px] max-h-[760px] w-full"
                  : "overlap-card-wrapper absolute inset-0"
              }
              style={{ zIndex: idx + 1 }}
            >
              <Link
                href={`/work?category=${cat.slug}`}
                className="overlap-card-inner group relative block h-full w-full overflow-hidden rounded-[10px] border border-[#292929] bg-[#292929] shadow-2xl"
                aria-label={`Explore ${cat.title} projects`}
              >
                {/* Mobile: the first panel only. Desktop: three side by side, each at native sharpness */}
                <div className="absolute inset-0 grid gap-[3px] bg-[#101010] md:grid-cols-3">
                  {cat.frames.map((src, fIdx) => (
                    <div key={src} className={`relative overflow-hidden ${fIdx > 0 ? "hidden md:block" : ""}`}>
                      <video
                        src={src}
                        poster={src.replace(".mp4", ".webp")}
                        muted
                        loop
                        playsInline
                        preload="none"
                        aria-hidden="true"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                  ))}
                </div>

                {/* Subtle cinematic bottom/top vignette for crisp typography */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/45 transition-opacity duration-500 group-hover:from-black/90"
                />

                {/* Top Metadata Bar */}
                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 md:p-8">
                  <span className="rounded-full border border-[#F2EFE6]/20 bg-[#101010]/65 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.2em] text-[#F2EFE6]/90 uppercase backdrop-blur-sm">
                    {cat.label}
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F2EFE6]/20 bg-[#101010]/65 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.16em] text-[#F2EFE6] uppercase backdrop-blur-sm transition-colors duration-300 group-hover:border-[#4F5D34] group-hover:bg-[#4F5D34] group-hover:text-[#F2EFE6]">
                    <span>View Gallery</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>

                {/* Bottom Centered Condensed Title */}
                <div className="absolute inset-x-0 bottom-0 flex flex-col items-center px-4 pb-6 text-center md:pb-10">
                  <h2 className="font-display text-[clamp(2rem,4.8vw,4.2rem)] leading-[0.96] font-normal uppercase tracking-[0.03em] text-[#F2EFE6] transition-transform duration-500 group-hover:-translate-y-1">
                    {cat.title}
                  </h2>
                  <p className="mt-2 max-w-[560px] text-xs font-normal tracking-wide text-[#F2EFE6]/75 md:text-sm">
                    {cat.subtitle}
                  </p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
