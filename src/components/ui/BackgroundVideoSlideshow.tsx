"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { aiMediaSlots } from "@/lib/aiMediaSlots";

export interface BackgroundVideoSlideshowProps {
  intervalMs?: number;
  fallbackImageSrc?: string;
  className?: string;
}

/**
 * One-by-one background video slideshow cycling through all video reels in `aiMediaSlots`,
 * with seamless photo fallback, `IntersectionObserver` off-screen pause/resume,
 * and `prefers-reduced-motion: reduce` support.
 */
export function BackgroundVideoSlideshow({
  intervalMs = 6000,
  fallbackImageSrc = aiMediaSlots["feast-ai"].src,
  className = "",
}: BackgroundVideoSlideshowProps) {
  const videos = useMemo(
    () =>
      Object.values(aiMediaSlots).filter((slot) => slot.kind === "video"),
    [],
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [inView, setInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.08 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const playableVideos = videos.filter((v) => !failedSrcs[v.src]);
  const currentVideo =
    playableVideos.length > 0
      ? playableVideos[activeIndex % playableVideos.length]
      : null;

  // Cycle one by one through playable videos while in view
  useEffect(() => {
    if (reducedMotion || !inView || playableVideos.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % playableVideos.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [intervalMs, inView, playableVideos.length, reducedMotion]);

  // Pause/resume active video element based on visibility & reduced-motion
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (reducedMotion || !inView) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  }, [inView, reducedMotion, currentVideo?.src]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Seamless Photo Fallback Layer */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={fallbackImageSrc}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover contrast-110 saturate-125"
      />

      {/* One-by-One Video Slideshow */}
      {!reducedMotion && currentVideo && (
        <AnimatePresence mode="sync">
          <motion.div
            key={currentVideo.id}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1.07 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 0.9, ease: "easeInOut" },
              scale: { duration: intervalMs / 1000 + 1, ease: "linear" },
            }}
            className="absolute inset-0"
          >
            <video
              ref={videoRef}
              src={currentVideo.src}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              onError={() =>
                setFailedSrcs((prev) => ({
                  ...prev,
                  [currentVideo.src]: true,
                }))
              }
              className="h-full w-full object-cover contrast-110 saturate-125"
            />
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}
