import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { siteContent } from "@/data/content";
import { AboutHero } from "@/components/about/AboutHero";

export const metadata: Metadata = {
  title: "About",
  description:
    "About VARVIZ — Visual Production & Creative Studio based in Erode & Coimbatore, Tamil Nadu.",
};

export default function AboutPage() {
  const hasCutout = fs.existsSync(
    path.join(process.cwd(), "public", "arrshan-cutout.png")
  );

  return (
    <>
      <AboutHero hasCutout={hasCutout} />

      {/* Light Editorial Contrast Band: Gear, Capabilities & Brand Collaborations */}
      <section
        id="process"
        data-header-theme="light"
        className="bg-[#F2EFE6] px-5 py-20 text-[#101010] md:px-10 md:py-28"
      >
        <div className="mx-auto max-w-[1320px]">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Left Sticky Heading */}
            <div className="lg:col-span-4">
              <p className="text-[11px] font-semibold tracking-[0.28em] text-[#4F5D34] uppercase">
                KIT &amp; CRAFT
              </p>
              <h2 className="font-display mt-2 text-[34px] leading-[0.98] font-medium uppercase tracking-[0.03em] text-[#101010] md:text-[46px]">
                EQUIPMENT &amp; SKILLS
              </h2>
              <p className="mt-4 max-w-[340px] text-sm leading-relaxed text-[#292929]/80">
                Verified production tools and creative disciplines used across
                commercial sets, live performances, and narrative shoots.
              </p>
            </div>

            {/* Right Gear & Skills Table */}
            <div className="lg:col-span-8">
              <div className="divide-y divide-[#101010]/10 border-t border-b border-[#101010]/10">
                {siteContent.about.gear.map((row) => (
                  <div
                    key={row.category}
                    className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-center sm:gap-6"
                  >
                    <span className="text-[11px] font-semibold tracking-[0.2em] text-[#4F5D34] uppercase sm:col-span-3">
                      {row.category}
                    </span>
                    <span className="text-base font-semibold text-[#101010] sm:col-span-5">
                      {row.item}
                    </span>
                    <span className="text-xs leading-relaxed text-[#292929]/75 sm:col-span-4">
                      {row.note}
                    </span>
                  </div>
                ))}
              </div>

              {/* Client Highlights Observed on Instagram */}
              <div className="mt-12">
                <p className="text-[11px] font-semibold tracking-[0.25em] text-[#292929]/65 uppercase">
                  FEATURED COLLABORATIONS &amp; HIGHLIGHTS
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {siteContent.about.selectedClients.map((client) => (
                    <span
                      key={client}
                      className="rounded-full border border-[#101010]/15 bg-[#101010]/5 px-4 py-2 text-xs font-medium text-[#101010]"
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
