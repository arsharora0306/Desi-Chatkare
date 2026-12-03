"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";

export interface SmoothScrollProps {
  children: ReactNode;
}

/**
 * Client wrapper enabling Lenis smooth scrolling on desktop while
 * respecting `prefers-reduced-motion: reduce`.
 */
export function SmoothScroll({ children }: SmoothScrollProps) {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    });

    let rafId = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };

    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
