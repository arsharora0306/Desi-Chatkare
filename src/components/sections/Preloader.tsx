"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { brandData } from "@/lib/brandData";

/**
 * Section 1 — Fast, joyful ~1.3s brand intro preloader on Mango Yellow.
 * Respects `prefers-reduced-motion` and provides a Skip button.
 */
export function Preloader() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      setIsVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setIsVisible(false);
    }, 1300);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="desi-chatkare-preloader"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-mango-yellow px-6 text-center halftone-bg"
          role="status"
          aria-live="polite"
          aria-label="Loading Desi Chatkare"
        >
          <button
            type="button"
            onClick={() => setIsVisible(false)}
            className="absolute right-5 top-5 rounded-full border-[2.5px] border-charcoal-ink bg-warm-cream px-4 py-1.5 font-display text-xs font-extrabold uppercase tracking-wider text-charcoal-ink shadow-[3px_3px_0px_#181412] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pure-white"
          >
            Skip
          </button>

          <motion.div
            initial={{ scale: 0.75, opacity: 0, rotate: -8 }}
            animate={{
              scale: [0.75, 1.08, 1],
              opacity: 1,
              rotate: [0, 4, 0],
            }}
            transition={{
              duration: 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative h-32 w-32 sm:h-40 sm:w-40 overflow-hidden rounded-full border-[4px] border-charcoal-ink bg-pure-white shadow-[8px_8px_0px_#181412]"
          >
            <Image
              src={brandData.assets.circularLogo}
              alt={`${brandData.name} logo`}
              fill
              sizes="(max-width: 640px) 128px, 160px"
              className="object-cover"
              priority
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="mt-6 font-gurmukhi text-2xl sm:text-4xl font-extrabold text-charcoal-ink drop-shadow-[2px_2px_0px_#FFF8EB]"
          >
            ਓਏ ਹੋਏ! ਸਵਾਗਤ ਹੈ ਜੀ!
          </motion.p>

          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.35 }}
            className="mt-2 rounded-full border-2 border-charcoal-ink bg-chatkare-red px-4 py-1 font-display text-xs font-extrabold uppercase tracking-widest text-pure-white shadow-[3px_3px_0px_#181412]"
          >
            FULL DESI • FULL CHATKARA
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
