"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";

/**
 * Scroll-linked wavy SVG ribbon powered by `useScroll` + `useTransform`.
 * Animates both the wave stroke `pathLength` and curved `<textPath startOffset>`
 * as the user scrolls, with static fallback for `prefers-reduced-motion: reduce`.
 */
export function ScrollCurvedRibbon() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const pathLength = useTransform(scrollYProgress, [0, 0.75], [0.25, 1]);
  const textOffset = useTransform(scrollYProgress, [0, 1], ["-15%", "22%"]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative w-full overflow-x-clip py-6 sm:py-10 bg-warm-cream select-none"
    >
      <svg
        viewBox="0 0 1440 160"
        className="h-24 w-full sm:h-32 overflow-visible"
        preserveAspectRatio="none"
      >
        <defs>
          <path
            id="chatkare-wave-path"
            d="M -80 85 Q 180 15, 420 85 T 920 85 T 1420 85 T 1640 85"
          />
        </defs>

        {/* Soft Mango Shadow Ribbon */}
        <path
          d="M -80 85 Q 180 15, 420 85 T 920 85 T 1420 85 T 1640 85"
          fill="none"
          stroke="#FFB800"
          strokeWidth="44"
          strokeLinecap="round"
          opacity="0.35"
          transform="translate(0, 8)"
        />

        {/* Scroll-Animated Chatkare Red Ribbon Stroke */}
        <motion.path
          d="M -80 85 Q 180 15, 420 85 T 920 85 T 1420 85 T 1640 85"
          fill="none"
          stroke="#E62E2D"
          strokeWidth="40"
          strokeLinecap="round"
          style={reducedMotion ? undefined : { pathLength }}
        />

        {/* Curved Scroll-Linked Typography */}
        <text
          fill="#FAF5EB"
          fontSize="18"
          fontWeight="800"
          letterSpacing="3"
          dy="6"
        >
          <motion.textPath
            href="#chatkare-wave-path"
            startOffset={reducedMotion ? "2%" : textOffset}
          >
            FULL DESI • FULL CHATKARA • OYE HOYE! • SWAAD AA GAYA! • FULL DESI • FULL CHATKARA • OYE HOYE! • SWAAD AA GAYA!
          </motion.textPath>
        </text>
      </svg>
    </div>
  );
}
