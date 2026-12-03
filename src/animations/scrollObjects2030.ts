"use client";

import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

function ensureScrollTrigger(): boolean {
  if (typeof window === "undefined") return false;
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
  return true;
}

function shouldDisableScrollObjects(): boolean {
  if (typeof window === "undefined") return true;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobile = window.innerWidth < 768;
  return reduced || isMobile;
}

/**
 * 2030 Scroll Object Animation:
 * Targets `[data-scroll-object]` elements and smoothly scrubs GPU-composited
 * `x`, `y`, `rotate`, and `scale` transforms based on `data-scroll-speed`,
 * `data-scroll-speed-x`, `data-scroll-rotate`, and `data-scroll-scale`.
 */
export function animateScrollObjects2030(
  containerRef: RefObject<HTMLElement | null>,
): () => void {
  const container = containerRef.current;
  if (!container || !ensureScrollTrigger() || shouldDisableScrollObjects()) {
    return () => {};
  }

  const ctx = gsap.context(() => {
    const objects = container.querySelectorAll<HTMLElement>(
      "[data-scroll-object]",
    );

    objects.forEach((el) => {
      const speedY = Number(el.dataset.scrollSpeed ?? "-24");
      const speedX = Number(el.dataset.scrollSpeedX ?? "0");
      const rotateDelta = Number(el.dataset.scrollRotate ?? "0");
      const targetScale = Number(el.dataset.scrollScale ?? "1");

      gsap.to(el, {
        y: speedY,
        x: speedX,
        rotate: rotateDelta,
        scale: targetScale,
        ease: "none",
        force3D: true,
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.65,
        },
      });
    });
  }, container);

  return () => ctx.revert();
}
