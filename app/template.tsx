"use client";

import React, { useEffect } from "react";
import { motion } from "framer-motion";

// Fade between pages only: the first page must be visible before any script has run
let hasLoaded = false;

export default function Template({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    hasLoaded = true;
  }, []);

  return (
    <motion.div
      initial={hasLoaded ? { opacity: 0, y: 10 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
