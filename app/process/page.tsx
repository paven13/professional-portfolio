import React from "react";
import type { Metadata } from "next";
import { ProcessSection } from "@/components/about/ProcessSection";

export const metadata: Metadata = {
  title: "Process",
  description:
    "How VARVIZ grows a brand, step by step: audit, strategy, setup, content, campaigns, optimisation and reporting.",
};

export default function ProcessPage() {
  return <ProcessSection />;
}
