"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

type CursorMode = "default" | "dish" | "topping" | "order" | "copy";

const CURSOR_CONFIG: Record<
  Exclude<CursorMode, "default">,
  { label: string; bg: string; text: string }
> = {
  dish: { label: "CHAKH LO!", bg: "bg-mango-yellow", text: "text-[#1A1A1A]" },
  topping: {
    label: "ADD TOPPING",
    bg: "bg-chatkare-red",
    text: "text-white",
  },
  order: { label: "ORDER", bg: "bg-masala-orange", text: "text-white" },
  copy: { label: "COPY", bg: "bg-pure-white", text: "text-charcoal-ink" },
};

const CURSOR_SPRING = { stiffness: 420, damping: 28, mass: 0.35 };

/**
 * Contextual desktop cursor with smooth spring physics that expands into
 * neo-brutalist sticker badges over `[data-cursor]` targets.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, CURSOR_SPRING);
  const y = useSpring(rawY, CURSOR_SPRING);

  useEffect(() => {
    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!canHover || reduced) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = (e.target as HTMLElement | null)?.closest?.(
        "[data-cursor]",
      ) as HTMLElement | null;
      const attr = target?.dataset.cursor as CursorMode | undefined;
      if (attr && attr in CURSOR_CONFIG) {
        setMode(attr);
      } else {
        setMode("default");
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [rawX, rawY, visible]);

  if (!enabled || !visible) return null;

  const badge = mode !== "default" ? CURSOR_CONFIG[mode] : null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className="pointer-events-none fixed left-0 top-0 z-[95] -translate-x-1/2 -translate-y-1/2"
    >
      {badge ? (
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 450, damping: 24 }}
          className={`rounded-full border-[1.5px] border-[#1A1A1A] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider shadow-[3px_3px_0px_#1A1A1A] whitespace-nowrap ${badge.bg} ${badge.text}`}
        >
          {badge.label}
        </motion.div>
      ) : (
        <div className="h-3.5 w-3.5 rounded-full border-[1.5px] border-[#1A1A1A] bg-mango-yellow/90 shadow-[2px_2px_0px_#1A1A1A]" />
      )}
    </motion.div>
  );
}
