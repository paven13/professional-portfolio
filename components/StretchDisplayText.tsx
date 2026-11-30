"use client";

import React, { useCallback, useRef } from "react";

interface StretchDisplayTextProps {
  text: string;
  maxScale?: number;
  className?: string;
}

export function StretchDisplayText({
  text,
  maxScale = 1.38,
  className = "",
}: StretchDisplayTextProps) {
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLSpanElement>) => {
      const pointerX = e.clientX;

      for (let i = 0; i < text.length; i++) {
        const el = letterRefs.current[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const radius = Math.max(120, rect.width * 2.6);
        const dist = Math.abs(pointerX - centerX);

        let scale = 1;
        if (dist < radius) {
          const t = dist / radius;
          const weight = 0.5 * (1 + Math.cos(Math.PI * t));
          scale = 1 + (maxScale - 1) * weight;
        }
        el.style.transform = `scaleY(${scale.toFixed(4)})`;
      }
    },
    [maxScale, text.length]
  );

  const handleMouseLeave = useCallback(() => {
    for (let i = 0; i < text.length; i++) {
      const el = letterRefs.current[i];
      if (el) {
        el.style.transform = "scaleY(1)";
      }
    }
  }, [text.length]);

  return (
    <span
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label={text}
      className={`inline-block cursor-default ${className}`}
    >
      {Array.from(text).map((char, idx) => (
        <span
          key={`${idx}-${char}`}
          ref={(el) => {
            letterRefs.current[idx] = el;
          }}
          aria-hidden="true"
          className="inline-block will-change-transform"
          style={{
            transformOrigin: "bottom center",
            transform: "scaleY(1)",
            transition: "transform 200ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}
