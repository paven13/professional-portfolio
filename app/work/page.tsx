import React, { Suspense } from "react";
import type { Metadata } from "next";
import { WorkGalleryClient } from "@/components/work/WorkGalleryClient";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Explore cinematography projects by Arrshan across Short Films, Commercials, Weddings, Music Videos, Automotive, Fashion & Reels.",
};

export default function WorkPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#0C0C0C] text-sm tracking-widest text-white/60 uppercase">
          Loading Gallery...
        </div>
      }
    >
      <WorkGalleryClient />
    </Suspense>
  );
}
