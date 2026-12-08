import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "Meet Arrshan — entrepreneur, cinematographer and founder of VARVIZ, a visual production & creative studio based in Erode & Coimbatore, Tamil Nadu.",
};

export default function AboutPage() {
  const hasCutout = fs.existsSync(
    path.join(process.cwd(), "public", "arrshan-cutout.webp")
  );

  return <AboutHero hasCutout={hasCutout} />;
}
