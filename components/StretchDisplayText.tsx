"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

interface StretchDisplayTextProps {
  text: string;
  maxLift?: number;
  className?: string;
}

export function StretchDisplayText({
  text,
  maxLift = 12,
  className = "",
}: StretchDisplayTextProps) {
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [weights, setWeights] = useState<number[]>(() =>
    Array.from({ length: text.length }, () => 0)
  );

  useEffect(() => {
    setWeights(Array.from({ length: text.length }, () => 0));
  }, [text]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLSpanElement>) => {
      const pointerX = e.clientX;

      const nextWeights = letterRefs.current.slice(0, text.length).map((el) => {
        if (!el) return 0;
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const radius = Math.max(150, rect.width * 2.4);
        const dist = Math.abs(pointerX - centerX);
        if (dist >= radius) return 0;
        const t = dist / radius;
        return 0.5 * (1 + Math.cos(Math.PI * t));
      });

      setWeights(nextWeights);
    },
    [text.length]
  );

  const handleMouseLeave = useCallback(() => {
    setWeights(Array.from({ length: text.length }, () => 0));
  }, [text.length]);

  return (
    <span
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label={text}
      className={`inline-block cursor-default ${className}`}
    >
      {Array.from(text).map((char, idx) => {
        const w = weights[idx] ?? 0;
        const liftY = -(maxLift * w);
        const isLit = w > 0.45;
        return (
          <span
            key={`${idx}-${char}`}
            ref={(el) => {
              letterRefs.current[idx] = el;
            }}
            aria-hidden="true"
            className="inline-block will-change-transform"
            style={{
              transform: `translateY(${liftY.toFixed(2)}px)`,
              color: isLit ? "#4F5D34" : undefined,
              transition:
                "transform 240ms cubic-bezier(0.22, 1, 0.36, 1), color 220ms ease-out",
            }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        );
      })}
    </span>
  );
}
