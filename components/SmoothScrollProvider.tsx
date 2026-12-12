"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScrollContextValue {
  scrollToTop: () => void;
  scrollToElement: (target: string | HTMLElement) => void;
  reducedMotion: boolean;
}

const ScrollContext = createContext<ScrollContextValue>({
  scrollToTop: () => {},
  scrollToElement: () => {},
  reducedMotion: false,
});

export function useSmoothScroll() {
  return useContext(ScrollContext);
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);

    const onMotionChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };
    mq.addEventListener("change", onMotionChange);

    if (mq.matches) {
      return () => mq.removeEventListener("change", onMotionChange);
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const rafCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafCallback);
    gsap.ticker.lagSmoothing(0);

    // A glide still in progress would carry on into the next page, so end it when navigating
    const endGlide = () => {
      lenis.stop();
      lenis.start();
    };
    const onLinkClick = (e: MouseEvent) => {
      if ((e.target as Element).closest?.('a[href^="/"]')) endGlide();
    };
    window.addEventListener("click", onLinkClick, true);
    window.addEventListener("popstate", endGlide);

    return () => {
      window.removeEventListener("click", onLinkClick, true);
      window.removeEventListener("popstate", endGlide);
      gsap.ticker.remove(rafCallback);
      lenis.destroy();
      lenisRef.current = null;
      mq.removeEventListener("change", onMotionChange);
    };
  }, []);

  const scrollToTop = () => {
    if (lenisRef.current && !reducedMotion) {
      lenisRef.current.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  const scrollToElement = (target: string | HTMLElement) => {
    if (lenisRef.current && !reducedMotion) {
      lenisRef.current.scrollTo(target, { duration: 1.1 });
    } else {
      const el =
        typeof target === "string" ? document.querySelector(target) : target;
      el?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <ScrollContext.Provider
      value={{ scrollToTop, scrollToElement, reducedMotion }}
    >
      {children}
    </ScrollContext.Provider>
  );
}
