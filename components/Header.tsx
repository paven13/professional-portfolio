"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { siteContent } from "@/data/content";
import { RollingLink, RollingText } from "./RollingUI";
import { useSmoothScroll } from "./SmoothScrollProvider";

function BrandLogo({ isLight }: { isLight: boolean }) {
  return (
    <span className="inline-flex items-center select-none">
      <Image
        src={
          isLight
            ? "/assets/logo/varviz-mark-light.jpg"
            : "/assets/logo/varviz-mark-dark.jpg"
        }
        alt="VARVIZ"
        width={38}
        height={38}
        priority
        className="h-9 w-9 rounded-full object-cover ring-1 ring-[#292929]/50 transition-transform duration-200 hover:scale-105"
      />
    </span>
  );
}

export function Header() {
  const pathname = usePathname();
  const { scrollToElement, scrollToTop } = useSmoothScroll();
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

  // Links to the current page scroll instead of doing nothing: to their section, or back to the top
  const scrollWithinPage = (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return; // opening in a new tab
    const href = (e.target as HTMLElement).closest("a")?.getAttribute("href");
    if (!href?.startsWith("/")) return;
    const [path, hash] = href.split("#");
    if (pathname !== (path || "/")) return;
    e.preventDefault();
    setMobileMenuOpen(false);
    if (hash) {
      scrollToElement(`#${hash}`);
    } else {
      // drop any #section so a reload stays at the top; keeps the Work filter
      window.history.replaceState(null, "", pathname + window.location.search);
      scrollToTop();
    }
  };

  return (
    <>
      <header
        onClickCapture={scrollWithinPage}
        className={`fixed top-0 left-0 right-0 z-50 h-[84px] transition-colors duration-300 ${
          hasScrolled && !mobileMenuOpen
            ? effectiveLight
              ? "bg-[#F2EFE6]/85 backdrop-blur-md border-b border-[#101010]/10"
              : "bg-[#101010]/80 backdrop-blur-md border-b border-[#292929]"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-5 md:px-10">
          <Link
            href="/"
            aria-label="VARVIZ — Home"
            className="relative z-50 inline-flex items-center"
          >
            <BrandLogo isLight={effectiveLight} />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-5 md:flex lg:gap-7 [&:has(a:hover)_a:not(:hover)]:opacity-40 [&:has(a:focus-visible)_a:not(:focus-visible)]:opacity-40"
          >
            {siteContent.navLinks.map((item, idx) => {
              const isActive =
                !item.href.includes("#") &&
                (item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href));
              return (
                <React.Fragment key={item.label}>
                  {idx > 0 && !item.bold && (
                    <span
                      aria-hidden="true"
                      className={`select-none text-xs ${
                        effectiveLight ? "text-[#101010]/35" : "text-[#F2EFE6]/35"
                      }`}
                    >
                      ·
                    </span>
                  )}
                  {item.bold ? (
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className="rolling-trigger inline-flex items-center rounded-full bg-[#4F5D34] px-5 py-2.5 text-sm font-semibold tracking-wide text-[#F2EFE6] transition-[background-color,opacity] duration-200 hover:bg-[#617340]"
                    >
                      <RollingText label={item.label} />
                    </Link>
                  ) : (
                    <RollingLink
                      href={item.href}
                      label={item.label}
                      active={isActive}
                      className={`font-normal transition-[color,opacity] duration-200 ${
                        effectiveLight
                          ? "text-[#101010] hover:text-[#101010]"
                          : "text-[#F2EFE6] hover:text-[#F2EFE6]"
                      }`}
                    />
                  )}
                </React.Fragment>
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
                effectiveLight ? "bg-[#101010]" : "bg-[#F2EFE6]"
              } ${mobileMenuOpen ? "translate-y-[3.75px] rotate-45" : ""}`}
            />
            <span
              className={`block h-[1.5px] w-6 transition-all duration-300 ${
                effectiveLight ? "bg-[#101010]" : "bg-[#F2EFE6]"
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
            onClickCapture={scrollWithinPage}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#101010] px-6 pt-28 pb-10 md:hidden"
          >
            <nav aria-label="Mobile Navigation Links" className="flex flex-col gap-3">
              {siteContent.navLinks.map((item, idx) => {
                const isActive =
                  !item.href.includes("#") &&
                  (item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href));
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
                      className={
                        item.bold
                          ? "mt-3 inline-block rounded-full bg-[#4F5D34] px-7 py-3 text-sm font-semibold tracking-[0.16em] text-[#F2EFE6] uppercase"
                          : `font-display block text-[32px] leading-[1.08] font-bold tracking-tight uppercase transition-colors ${
                              isActive
                                ? "text-[#4F5D34]"
                                : "text-[#F2EFE6] hover:text-[#4F5D34]"
                            }`
                      }
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="border-t border-[#292929] pt-6 text-xs text-[#F2EFE6]/60">
              <p className="mb-2 uppercase tracking-[0.2em] text-[#F2EFE6]/60">
                {siteContent.brand.location}
              </p>
              <div className="flex items-center gap-5">
                <a
                  href={siteContent.brand.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F2EFE6] underline underline-offset-4 hover:text-[#4F5D34]"
                >
                  {siteContent.brand.instagramHandle}
                </a>
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-[#F2EFE6] underline decoration-[#4F5D34] underline-offset-4"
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
