import React, { Suspense } from "react";
import type { Metadata } from "next";
import { WorkGalleryClient } from "@/components/work/WorkGalleryClient";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Films and reels by VARVIZ for HIRA, Kalinga, Macaw Fit, Rajesh Jewellery, REC, Royal Embassy, Sarvaa Sweets, TVS, CarzSpa and Ero Men.",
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
