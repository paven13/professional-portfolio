"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronUp, Mail, MapPin, Phone, Share2 } from "lucide-react";
import { InstagramIcon } from "./BrandIcons";
import { RollingText } from "./RollingUI";
import { siteContent } from "@/data/content";
import { useSmoothScroll } from "./SmoothScrollProvider";

export function Footer() {
  const { scrollToTop } = useSmoothScroll();
  const [socialsOpen, setSocialsOpen] = useState(false);

  return (
    <footer
      data-header-theme="dark"
      className="border-t border-[#292929] bg-[#101010] text-[#F2EFE6]"
    >
      {/* 3-Column Contact Info Strip matching reference rhythm */}
      <div className="mx-auto max-w-[1320px] px-6 py-16 md:px-10 md:py-20">
        <div data-reveal className="mb-12 flex justify-center">
          <Image
            src="/assets/logo/varviz-mark-dark.jpg"
            alt="VARVIZ"
            width={84}
            height={84}
            className="h-20 w-20 rounded-full object-cover ring-1 ring-[#292929]"
          />
        </div>
        <div className="grid grid-cols-1 gap-10 text-center md:grid-cols-3 md:gap-8">
          <div data-reveal className="flex flex-col items-center gap-3">
            <Mail className="h-5 w-5 text-[#4F5D34]" aria-hidden="true" />
            <span className="text-[11px] font-medium tracking-[0.25em] text-[#F2EFE6]/55 uppercase">
              Email
            </span>
            <a
              href={siteContent.contact.emailHref}
              className="rolling-trigger inline-flex items-center text-[15px] font-medium text-[#F2EFE6] transition-colors"
            >
              <RollingText label={siteContent.contact.email} />
            </a>
          </div>

          <div data-reveal className="flex flex-col items-center gap-3">
            <MapPin className="h-5 w-5 text-[#4F5D34]" aria-hidden="true" />
            <span className="text-[11px] font-medium tracking-[0.25em] text-[#F2EFE6]/55 uppercase">
              Location
            </span>
            <p className="max-w-[260px] text-[15px] font-medium text-[#F2EFE6]">
              {siteContent.contact.address}
            </p>
          </div>

          <div data-reveal className="flex flex-col items-center gap-3">
            <Phone className="h-5 w-5 text-[#4F5D34]" aria-hidden="true" />
            <span className="text-[11px] font-medium tracking-[0.25em] text-[#F2EFE6]/55 uppercase">
              Phone / WhatsApp
            </span>
            <a
              href={siteContent.contact.phoneHref}
              className="rolling-trigger inline-flex items-center text-[15px] font-medium text-[#F2EFE6] transition-colors"
            >
              <RollingText label={siteContent.contact.phoneDisplay} />
            </a>
          </div>
        </div>
      </div>

      {/* Slim Bottom Footer Bar */}
      <div className="border-t border-[#292929]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center justify-items-center gap-4 px-5 py-7 text-[13px] font-medium text-[#F2EFE6]/80 md:grid-cols-[1fr_auto_1fr] md:px-10">
          {/* Left: Back to Top */}
          <button
            type="button"
            onClick={scrollToTop}
            className="rolling-trigger group inline-flex items-center gap-2 md:justify-self-start text-[#F2EFE6]/80 transition-colors hover:text-[#F2EFE6]"
            aria-label="Scroll back to top"
          >
            <ChevronUp
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-1"
              aria-hidden="true"
            />
            <RollingText label="Back to Top" />
          </button>

          {/* Center: Copyright */}
          <p className="text-center text-[#F2EFE6]/55">
            © {siteContent.brand.copyrightYear} {siteContent.brand.fullName}. All
            rights reserved.
          </p>

          {/* Right: Follow Us hover-reveal */}
          <div
            className="relative flex items-center gap-3 md:justify-self-end"
            onMouseEnter={() => setSocialsOpen(true)}
            onMouseLeave={() => setSocialsOpen(false)}
          >
            <div
              className={`hidden items-center gap-4 transition-all duration-300 md:absolute md:right-0 md:flex ${
                socialsOpen
                  ? "translate-y-0 opacity-100"
                  : "pointer-events-none translate-y-2 opacity-0"
              }`}
            >
              <a
                href={siteContent.brand.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rolling-trigger inline-flex items-center gap-1.5 text-[#F2EFE6] transition-colors"
              >
                <InstagramIcon className="h-4 w-4" />
                <RollingText label="Instagram" />
              </a>
              <Link
                href="/contact"
                className="rolling-trigger text-[#F2EFE6]/80 transition-colors hover:text-[#F2EFE6]"
              >
                <RollingText label="Book" />
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setSocialsOpen((v) => !v)}
              aria-expanded={socialsOpen}
              className={`rolling-trigger inline-flex items-center gap-2 text-[#F2EFE6]/85 transition-opacity duration-200 hover:text-[#F2EFE6] ${
                socialsOpen ? "md:invisible" : ""
              }`}
            >
              <RollingText label="Follow Us" />
              <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            {/* Mobile always-accessible social links */}
            <div className="flex items-center gap-4 md:hidden">
              <a
                href={siteContent.brand.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-[#F2EFE6] hover:text-[#4F5D34]"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
