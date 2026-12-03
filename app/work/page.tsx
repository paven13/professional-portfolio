import React, { Suspense } from "react";
import type { Metadata } from "next";
import { WorkGalleryClient } from "@/components/work/WorkGalleryClient";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Explore visual production projects by VARVIZ across Short Films, Commercials, Weddings, Music Videos, Automotive, Fashion & Reels.",
};

export default function WorkPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#101010] text-sm tracking-widest text-[#F2EFE6]/60 uppercase">
          Loading Gallery...
        </div>
      }
    >
      <WorkGalleryClient />
    </Suspense>
  );
}
