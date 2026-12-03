"use client";

import { useEffect, useRef, useState } from "react";
import { Film, Play, Sparkles } from "lucide-react";
import { aiMediaSlots, type AiMediaSlotId } from "@/lib/aiMediaSlots";

export interface AiMediaSlotProps {
  slotId: AiMediaSlotId;
  className?: string;
}

/**
 * Renders a food `.webp`/`.jpg`/`.png` image (`loading="lazy"`) or looping `.mp4`/`.webm` video
 * with a real photography poster thumbnail, animated play indicator, and `IntersectionObserver` pause/resume.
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
      className={`relative overflow-hidden rounded-[20px] border-[1.5px] border-charcoal-ink shadow-[4px_4px_0px_#1A1A1A] ${slot.accentBg} ${className}`}
    >
      {!mediaFailed ? (
        slot.kind === "video" ? (
          <>
            {slot.poster && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={slot.poster}
                alt=""
                loading="lazy"
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}
            <video
              ref={videoRef}
              src={slot.src}
              poster={slot.poster}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-label={slot.alt}
              onError={() => setMediaFailed(true)}
              className="relative z-[1] h-full w-full object-cover"
            />
          </>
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
          <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-charcoal-ink/15 bg-mango-yellow text-charcoal-ink shadow-sm">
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
        </div>
      )}

      {slot.kind === "video" && !mediaFailed && (
        <span className="pointer-events-none absolute bottom-2.5 left-2.5 z-[2] inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#1A1A1A]/85 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#FAF5EB] backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mango-yellow opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-mango-yellow" />
          </span>
          <Play className="h-2.5 w-2.5 fill-mango-yellow text-mango-yellow" />
          Motion View
        </span>
      )}
    </div>
  );
}
