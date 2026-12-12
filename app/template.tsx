"use client";

import React, { useEffect } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";

// Fade between pages only: the first page must be visible before any script has run
let hasLoaded = false;

export default function Template({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    hasLoaded = true;
  }, []);

  // Anything marked data-reveal fades up as it is scrolled into view
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const hidden = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const { target, isIntersecting, boundingClientRect } of entries) {
          if (isIntersecting) {
            if (hidden.has(target)) {
              gsap.to(target, {
                opacity: 1,
                y: 0,
                duration: 0.9,
                delay: order++ * 0.09,
                ease: "power3.out",
              });
            }
            observer.unobserve(target);
          } else if (boundingClientRect.top >= window.innerHeight) {
            // only hide what is still out of sight, so nothing on screen blinks
            hidden.add(target);
            gsap.set(target, { opacity: 0, y: 36 });
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      hidden.forEach((el) => {
        gsap.killTweensOf(el);
        gsap.set(el, { clearProps: "opacity,transform" });
      });
    };
  }, []);

  return (
    <motion.div
      initial={hasLoaded ? { opacity: 0, y: 10 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
