import type { Metadata } from "next";
import Image from "next/image";
import { InstagramIcon } from "@/components/BrandIcons";
import { siteContent } from "@/data/content";
import { RollingButton } from "@/components/RollingUI";
import { StretchDisplayText } from "@/components/StretchDisplayText";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Arrshan — Freelance Cinematographer, Creator & Entrepreneur based in Erode & Coimbatore, Tamil Nadu.",
};

export default function AboutPage() {
  return (
    <>
      {/* Dark Editorial Portrait & Story */}
      <section
        data-header-theme="dark"
        className="bg-[#0C0C0C] px-5 pt-32 pb-20 text-white md:px-10 md:pt-40 md:pb-28"
      >
        <div className="mx-auto max-w-[1320px]">
          <p className="text-[11px] font-medium tracking-[0.28em] text-[#E59A3C] uppercase">
            {siteContent.about.eyebrow}
          </p>
          <h1 className="font-display mt-2 text-[clamp(4.5rem,14vw,10.5rem)] leading-[0.86] uppercase text-white">
            <StretchDisplayText text={siteContent.about.headline} />
          </h1>

          <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Portrait Column */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[10px] border border-white/10 bg-[#141414]">
                <Image
                  src={siteContent.about.portrait}
                  alt={siteContent.about.portraitAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 94vw, 520px"
                  className="object-cover"
                />
              </div>
              <p className="mt-3 text-[11px] text-[#E59A3C]">
                {siteContent.about.portraitPlaceholderNote}
              </p>
            </div>

            {/* Bio Column */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <p className="text-xl leading-relaxed font-medium text-white md:text-2xl">
                {siteContent.about.bioLead}
              </p>

              <div className="mt-6 space-y-5 text-[15px] leading-[1.8] text-[#A3A3A3] md:text-base">
                {siteContent.about.bioParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              {/* Grounded Profile Facts */}
              <div className="mt-10 grid grid-cols-1 gap-6 border-y border-white/10 py-6 sm:grid-cols-3">
                {siteContent.about.stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-[10px] font-medium tracking-[0.25em] text-[#777777] uppercase">
                      {stat.label}
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-white">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <RollingButton href="/contact" label="Let's Work Together" />
                <a
                  href={siteContent.brand.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-[52px] items-center gap-2 rounded-full border border-white/20 px-7 text-sm font-medium text-white/90 transition-colors hover:border-[#E59A3C] hover:text-[#E59A3C]"
                >
                  <InstagramIcon className="h-4 w-4" />
                  <span>{siteContent.brand.instagramHandle}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Light Editorial Contrast Band: Gear, Capabilities & Brand Collaborations */}
      <section
        data-header-theme="light"
        className="bg-white px-5 py-20 text-[#0C0C0C] md:px-10 md:py-28"
      >
        <div className="mx-auto max-w-[1320px]">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Left Sticky Heading */}
            <div className="lg:col-span-4">
              <p className="text-[11px] font-semibold tracking-[0.28em] text-[#E59A3C] uppercase">
                KIT &amp; CRAFT
              </p>
              <h2 className="font-display mt-2 text-[62px] leading-[0.88] uppercase text-[#0C0C0C] md:text-[80px]">
                EQUIPMENT &amp; SKILLS
              </h2>
              <p className="mt-4 max-w-[340px] text-sm leading-relaxed text-[#555555]">
                Verified production tools and creative disciplines used across
                commercial sets, live performances, and narrative shoots.
              </p>
            </div>

            {/* Right Gear & Skills Table */}
            <div className="lg:col-span-8">
              <div className="divide-y divide-black/10 border-t border-b border-black/10">
                {siteContent.about.gear.map((row) => (
                  <div
                    key={row.category}
                    className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-center sm:gap-6"
                  >
                    <span className="text-[11px] font-semibold tracking-[0.2em] text-[#777777] uppercase sm:col-span-3">
                      {row.category}
                    </span>
                    <span className="text-base font-semibold text-[#0C0C0C] sm:col-span-5">
                      {row.item}
                    </span>
                    <span className="text-xs leading-relaxed text-[#555555] sm:col-span-4">
                      {row.note}
                    </span>
                  </div>
                ))}
              </div>

              {/* Client Highlights Observed on Instagram */}
              <div className="mt-12">
                <p className="text-[11px] font-semibold tracking-[0.25em] text-[#777777] uppercase">
                  FEATURED COLLABORATIONS &amp; HIGHLIGHTS
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {siteContent.about.selectedClients.map((client) => (
                    <span
                      key={client}
                      className="rounded-full border border-black/15 bg-[#F8F8F8] px-4 py-2 text-xs font-medium text-[#0C0C0C]"
                    >
                      {client}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
