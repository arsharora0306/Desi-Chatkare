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

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * 2030 Bidirectional Scroll Motion + Desktop Pointer Tilt:
 * - `[data-scroll-object]` elements smoothly drift along X/Y/rotate/scale in both
 *   scroll directions (downward drift on scroll down, upward lift on scroll up).
 * - `[data-mouse-tilt]` elements respond to subtle pointer parallax on `pointer: fine` devices.
 * - Mobile (`< 768px`) uses gentler amplitude; `prefers-reduced-motion: reduce` disables motion.
 */
export function animateScrollObjects2030(
  containerRef: RefObject<HTMLElement | null>,
): () => void {
  const container = containerRef.current;
  if (!container || !ensureScrollTrigger() || prefersReducedMotion()) {
    return () => {};
  }

  const isMobile = window.innerWidth < 768;
  const amp = isMobile ? 0.45 : 1;

  const ctx = gsap.context(() => {
    const objects = container.querySelectorAll<HTMLElement>(
      "[data-scroll-object]",
    );

    objects.forEach((el) => {
      const speedY = Number(el.dataset.scrollSpeed ?? "-24") * amp;
      const speedX = Number(el.dataset.scrollSpeedX ?? "0") * amp;
      const rotateDelta = Number(el.dataset.scrollRotate ?? "0") * amp;
      const targetScale = Number(el.dataset.scrollScale ?? "1");

      gsap.fromTo(
        el,
        {
          y: -speedY * 0.5,
          x: -speedX * 0.5,
          rotate: -rotateDelta * 0.5,
          scale: 1,
        },
        {
          y: speedY * 0.5,
          x: speedX * 0.5,
          rotate: rotateDelta * 0.5,
          scale: targetScale,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.75,
          },
        },
      );
    });
  }, container);

  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const cleanupListeners: (() => void)[] = [];

  if (finePointer) {
    const tiltEls =
      container.querySelectorAll<HTMLElement>("[data-mouse-tilt]");

    tiltEls.forEach((el) => {
      const maxShift = Number(el.dataset.mouseShift ?? "12");
      const maxRot = Number(el.dataset.mouseRotate ?? "4");

      const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
      const rxTo = gsap.quickTo(el, "rotationX", {
        duration: 0.5,
        ease: "power3.out",
      });
      const ryTo = gsap.quickTo(el, "rotationY", {
        duration: 0.5,
        ease: "power3.out",
      });

      gsap.set(el, { transformPerspective: 900, transformStyle: "preserve-3d" });

      const onMove = (e: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        xTo(nx * maxShift);
        yTo(ny * maxShift);
        rxTo(-ny * maxRot);
        ryTo(nx * maxRot);
      };

      const onLeave = () => {
        xTo(0);
        yTo(0);
        rxTo(0);
        ryTo(0);
      };

      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);

      cleanupListeners.push(() => {
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
      });
    });
  }

  return () => {
    cleanupListeners.forEach((fn) => fn());
    ctx.revert();
  };
}
