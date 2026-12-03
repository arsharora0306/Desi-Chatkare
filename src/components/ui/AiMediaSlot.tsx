"use client";

import { useEffect, useRef, useState } from "react";
import { Film, Sparkles } from "lucide-react";
import { aiMediaSlots, type AiMediaSlotId } from "@/lib/aiMediaSlots";

export interface AiMediaSlotProps {
  slotId: AiMediaSlotId;
  className?: string;
}

/**
 * Renders an AI `.webp` image (`loading="lazy"`) or `.mp4` looping video
 * (paused off-screen via `IntersectionObserver`), with a high-contrast
 * stylized fallback visual when the asset is not yet in `public/media/`.
 */
export function AiMediaSlot({
  slotId,
  className = "h-56 w-full",
}: AiMediaSlotProps) {
  const slot = aiMediaSlots[slotId];
  const [mediaFailed, setMediaFailed] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (slot.kind !== "video" || mediaFailed) return;
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced) {
      video.pause();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [slot.kind, mediaFailed]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden rounded-2xl border-[2.5px] border-charcoal-ink ${slot.accentBg} ${className}`}
    >
      {!mediaFailed ? (
        slot.kind === "video" ? (
          <video
            ref={videoRef}
            src={slot.src}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-label={slot.alt}
            onError={() => setMediaFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={slot.src}
            alt={slot.alt}
            loading="lazy"
            onError={() => setMediaFailed(true)}
            className="h-full w-full object-cover"
          />
        )
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center p-5 text-center halftone-bg">
          <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-charcoal-ink bg-mango-yellow text-charcoal-ink shadow-[3px_3px_0px_#181412]">
            {slot.kind === "video" ? (
              <Film className="h-6 w-6" />
            ) : (
              <Sparkles className="h-6 w-6" />
            )}
          </div>
          <p className="font-gurmukhi text-lg font-extrabold">
            {slot.gurmukhi}
          </p>
          <p className="font-display text-base font-extrabold uppercase leading-tight">
            {slot.title}
          </p>
          <span className="mt-2 inline-block rounded-full border-2 border-charcoal-ink bg-pure-white px-3 py-0.5 font-display text-[10px] font-extrabold uppercase tracking-wider text-charcoal-ink">
            AI Visual Slot — Ready for Asset
          </span>
        </div>
      )}

      {/* Honest Illustrative Badge Overlay */}
      <span className="pointer-events-none absolute bottom-2.5 left-2.5 rounded-full border-2 border-charcoal-ink bg-pure-white/95 px-2.5 py-0.5 font-display text-[10px] font-extrabold uppercase tracking-wider text-charcoal-ink">
        Illustrative Brand Visual
      </span>
    </div>
  );
}
