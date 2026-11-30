"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { siteContent } from "@/data/content";
import { RollingLink } from "./RollingUI";

function BrandLogo({ isLight }: { isLight: boolean }) {
  const textColor = isLight ? "#0C0C0C" : "#FFFFFF";
  const subColor = isLight ? "#555555" : "#999999";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="30"
        height="22"
        viewBox="0 0 30 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="transition-colors duration-300"
      >
        <rect
          x="1"
          y="1"
          width="28"
          height="20"
          rx="2.5"
          stroke={textColor}
          strokeWidth="1.6"
        />
        <circle cx="15" cy="11" r="4.5" stroke="#E59A3C" strokeWidth="1.6" />
        <circle cx="24" cy="5.5" r="1.2" fill="#E59A3C" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`text-[15px] font-semibold tracking-[0.22em] transition-colors duration-300`}
          style={{ color: textColor }}
        >
          ARRSHAN
        </span>
        <span
          className="text-[9px] font-medium tracking-[0.28em] uppercase transition-colors duration-300"
          style={{ color: subColor }}
        >
          CINEMATOGRAPHER
        </span>
      </span>
    </span>
  );
}

export function Header() {
  const pathname = usePathname();
  const [isLightTheme, setIsLightTheme] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const detectHeaderTheme = () => {
      setHasScrolled(window.scrollY > 24);
      const probeY = 44;
      const themedSections = document.querySelectorAll<HTMLElement>(
        "[data-header-theme]"
      );
      let matchedTheme: string = "dark";
      themedSections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          const val = section.getAttribute("data-header-theme");
          if (val === "light" || val === "dark") {
            matchedTheme = val;
          }
        }
      });
      setIsLightTheme(matchedTheme === "light");
    };

    detectHeaderTheme();
    window.addEventListener("scroll", detectHeaderTheme, { passive: true });
    window.addEventListener("resize", detectHeaderTheme, { passive: true });

    const timer = window.setTimeout(detectHeaderTheme, 120);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", detectHeaderTheme);
      window.removeEventListener("resize", detectHeaderTheme);
    };
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const effectiveLight = isLightTheme && !mobileMenuOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-[84px] transition-colors duration-300 ${
          hasScrolled && !mobileMenuOpen
            ? effectiveLight
              ? "bg-white/85 backdrop-blur-md border-b border-black/5"
              : "bg-[#0C0C0C]/75 backdrop-blur-md border-b border-white/5"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-5 md:px-10">
          <Link
            href="/"
            aria-label="Arrshan Cinematographer — Home"
            className="relative z-50 inline-flex items-center"
          >
            <BrandLogo isLight={effectiveLight} />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-10 md:flex [&:has(a:hover)_a:not(:hover)]:opacity-40 [&:has(a:focus-visible)_a:not(:focus-visible)]:opacity-40"
          >
            {siteContent.navLinks.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <RollingLink
                  key={item.href}
                  href={item.href}
                  label={item.label}
                  active={isActive}
                  className={`transition-[color,opacity] duration-200 ${
                    effectiveLight
                      ? "text-[#0C0C0C] hover:text-[#0C0C0C]"
                      : "text-white hover:text-white"
                  }`}
                />
              );
            })}
          </nav>

          {/* Mobile 2-Bar Burger Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-[6px] md:hidden"
          >
            <span
              className={`block h-[1.5px] w-6 transition-all duration-300 ${
                effectiveLight ? "bg-[#0C0C0C]" : "bg-white"
              } ${mobileMenuOpen ? "translate-y-[3.75px] rotate-45" : ""}`}
            />
            <span
              className={`block h-[1.5px] w-6 transition-all duration-300 ${
                effectiveLight ? "bg-[#0C0C0C]" : "bg-white"
              } ${mobileMenuOpen ? "-translate-y-[3.75px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0C0C0C] px-6 pt-28 pb-10 md:hidden"
          >
            <nav aria-label="Mobile Navigation Links" className="flex flex-col gap-3">
              {siteContent.navLinks.map((item, idx) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * idx, duration: 0.3 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`font-display block text-[64px] leading-[0.95] tracking-wider uppercase transition-colors ${
                        isActive
                          ? "text-[#E59A3C]"
                          : "text-white hover:text-[#E59A3C]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="border-t border-white/10 pt-6 text-xs text-[#999999]">
              <p className="mb-2 uppercase tracking-[0.2em] text-white/60">
                {siteContent.brand.location}
              </p>
              <div className="flex items-center gap-5">
                <a
                  href={siteContent.brand.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline underline-offset-4 hover:text-[#E59A3C]"
                >
                  {siteContent.brand.instagramHandle}
                </a>
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-[#E59A3C] underline underline-offset-4"
                >
                  Book a Shoot
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
