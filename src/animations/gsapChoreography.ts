"use client";

import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let isScrollTriggerRegistered = false;

function ensureScrollTrigger(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  if (!isScrollTriggerRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    isScrollTriggerRegistered = true;
  }
  return true;
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") {
    return true;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Animates the hero entrance using GPU-composited properties.
 * Skips motion when `prefers-reduced-motion: reduce` is enabled.
 */
export function animateHeroEntrance(
  containerRef: RefObject<HTMLElement | null>,
): () => void {
  const container = containerRef.current;
  if (!container || !ensureScrollTrigger() || prefersReducedMotion()) {
    return () => {};
  }

  const ctx = gsap.context(() => {
    const heroItems = container.querySelectorAll<HTMLElement>(
      "[data-gsap='hero-item']",
    );

    if (heroItems.length === 0) return;

    gsap.from(heroItems, {
      y: 22,
      opacity: 0,
      duration: 0.65,
      stagger: 0.08,
      ease: "power3.out",
      clearProps: "transform,opacity",
    });
  }, container);

  return () => ctx.revert();
}

/**
 * Reveals sections smoothly as they enter the viewport (`start: "top 88%"`, `once: true`)
 * so no section remains stuck at `opacity: 0`.
 */
export function animateSectionReveals(
  containerRef: RefObject<HTMLElement | null>,
): () => void {
  const container = containerRef.current;
  if (!container || !ensureScrollTrigger() || prefersReducedMotion()) {
    return () => {};
  }

  const ctx = gsap.context(() => {
    const sections = container.querySelectorAll<HTMLElement>(
      "section:not(:first-of-type)",
    );

    sections.forEach((section) => {
      gsap.from(section, {
        y: 28,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: section,
          start: "top 88%",
          once: true,
        },
      });
    });
  }, container);

  return () => ctx.revert();
}

/**
 * Applies subtle desktop-only parallax depth on decorative accents/badges.
 * Automatically disabled on mobile (`< 768px`) and `prefers-reduced-motion: reduce`.
 */
export function animateParallaxElements(
  containerRef: RefObject<HTMLElement | null>,
): () => void {
  const container = containerRef.current;
  if (
    !container ||
    !ensureScrollTrigger() ||
    prefersReducedMotion() ||
    window.innerWidth < 768
  ) {
    return () => {};
  }

  const ctx = gsap.context(() => {
    const parallaxNodes = container.querySelectorAll<HTMLElement>(
      "[data-gsap='parallax']",
    );

    parallaxNodes.forEach((node) => {
      const speed = Number(node.dataset.gsapSpeed ?? "-18");
      gsap.to(node, {
        y: speed,
        ease: "none",
        scrollTrigger: {
          trigger: node,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });
  }, container);

  return () => ctx.revert();
}
