"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Disc3, ExternalLink, Sparkles, X } from "lucide-react";
import { brandData } from "@/lib/brandData";
import { ChatkareButton } from "@/components/ui/ChatkareButton";
import { PunjabiBadge } from "@/components/ui/PunjabiBadge";

const WHEEL_DISHES = [
  { name: "Chatkare Gol Gappe", color: "#FFB800", textColor: "#1A1A1A" },
  { name: "Amritsari Stuffed Kulcha", color: "#E62E2D", textColor: "#FFFFFF" },
  { name: "Punjabi Chole Bhature", color: "#FF6B00", textColor: "#FFFFFF" },
  { name: "Smoky Paneer Tikka", color: "#FAF5EB", textColor: "#1A1A1A" },
  { name: "Chatpata Samosa Chaat", color: "#FFB800", textColor: "#1A1A1A" },
  { name: "Patiala Mango Lassi", color: "#E62E2D", textColor: "#FFFFFF" },
] as const;

const SLICE_DEG = 360 / WHEEL_DISHES.length;

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeSlice(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number,
) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? "0" : "1";
  return [
    "M",
    cx,
    cy,
    "L",
    start.x,
    start.y,
    "A",
    r,
    r,
    0,
    largeArc,
    0,
    end.x,
    end.y,
    "Z",
  ].join(" ");
}

export interface ChaklaRouletteModalProps {
  hideTrigger?: boolean;
  externalOpen?: boolean;
  onExternalClose?: () => void;
}

/**
 * Floating "Spin for Craving" FAB + Accessible 6-Slice Chakla Roulette Modal.
 */
export function ChaklaRouletteModal({
  hideTrigger = false,
  externalOpen,
  onExternalClose,
}: ChaklaRouletteModalProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = externalOpen !== undefined ? externalOpen : internalOpen;
  const setIsOpen = (next: boolean) => {
    if (externalOpen !== undefined) {
      if (!next) onExternalClose?.();
    } else {
      setInternalOpen(next);
    }
  };
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const handleSpin = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setWinner(null);

    const chosenIndex = Math.floor(Math.random() * WHEEL_DISHES.length);
    const sliceCenter = chosenIndex * SLICE_DEG + SLICE_DEG / 2;
    const targetMod = (360 - sliceCenter) % 360;
    const currentMod = rotation % 360;
    const delta = (targetMod - currentMod + 360) % 360;
    const nextRotation = rotation + 360 * 5 + delta;

    setRotation(nextRotation);

    window.setTimeout(() => {
      setIsSpinning(false);
      setWinner(WHEEL_DISHES[chosenIndex].name);
    }, 3550);
  };

  const whatsappUrl = winner
    ? `https://wa.me/917009281249?text=${encodeURIComponent(
        `Oye Hoye! Spin the Chakla picked ${winner} for me! Please help me order from Desi Chatkare.`,
      )}`
    : brandData.links.whatsapp;

  return (
    <>
      {/* Tactile Floating Action Button (when not hosted in unified stack) */}
      {!hideTrigger && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="fixed bottom-16 right-4 z-40 inline-flex items-center gap-2 rounded-full border-[1.5px] border-charcoal-ink bg-mango-yellow px-4 py-2.5 font-display text-xs sm:text-sm font-extrabold text-[#1C1917] shadow-[4px_4px_0px_var(--card-shadow)] transition-transform hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px_6px_0px_var(--card-shadow)] cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-chatkare-red/50 sm:bottom-16 sm:right-6"
        >
          <Disc3 className="h-4 w-4 text-chatkare-red" />
          Spin for Craving
        </button>
      )}

      <AnimatePresence>
        {isOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="chakla-modal-title"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-[#1A1A1A]/75 backdrop-blur-[2px]"
              aria-hidden="true"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: "spring", stiffness: 360, damping: 26 }}
              className="pop-card-lg relative z-10 w-full max-w-lg bg-warm-cream p-6 sm:p-8 text-center"
            >
              <button
                ref={closeRef}
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close craving roulette"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-charcoal-ink bg-pure-white text-charcoal-ink shadow-[2px_2px_0px_var(--card-shadow)] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <PunjabiBadge variant="red" tilt="left">
                SPIN THE CHAKLA • ਕੀ ਖਾਣਾ ਹੈ?
              </PunjabiBadge>

              <h2
                id="chakla-modal-title"
                className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-charcoal-ink"
              >
                Let Fate Pick Your Feast!
              </h2>

              {/* Spinning 6-Slice Wheel */}
              <div className="relative mx-auto my-5 flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
                {/* Top Pointer */}
                <div
                  aria-hidden="true"
                  className="absolute -top-3 left-1/2 z-20 -translate-x-1/2 border-l-[12px] border-r-[12px] border-t-[20px] border-l-transparent border-r-transparent border-t-charcoal-ink"
                />

                <div
                  style={{
                    transform: `rotate(${rotation}deg)`,
                    transition: isSpinning
                      ? "transform 3.5s cubic-bezier(0.16, 1, 0.3, 1)"
                      : "none",
                  }}
                  className="h-full w-full rounded-full border-[2px] border-charcoal-ink shadow-[4px_4px_0px_var(--card-shadow)] overflow-hidden"
                >
                  <svg viewBox="0 0 240 240" className="h-full w-full">
                    {WHEEL_DISHES.map((dish, idx) => {
                      const start = idx * SLICE_DEG;
                      const end = start + SLICE_DEG;
                      const mid = start + SLICE_DEG / 2;
                      return (
                        <g key={dish.name}>
                          <path
                            d={describeSlice(120, 120, 120, start, end)}
                            fill={dish.color}
                            stroke="#1A1A1A"
                            strokeWidth="1.5"
                          />
                          <text
                            x="120"
                            y="38"
                            fill={dish.textColor}
                            fontSize="8.5"
                            fontWeight="800"
                            textAnchor="middle"
                            transform={`rotate(${mid} 120 120)`}
                          >
                            {dish.name.split(" ").slice(0, 2).join(" ")}
                          </text>
                        </g>
                      );
                    })}
                    <circle
                      cx="120"
                      cy="120"
                      r="18"
                      fill="#1A1A1A"
                      stroke="#FAF5EB"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
              </div>

              {!winner ? (
                <ChatkareButton
                  variant="yellow"
                  size="lg"
                  onClick={handleSpin}
                  disabled={isSpinning}
                  icon={<Disc3 className={`h-5 w-5 ${isSpinning ? "animate-spin" : ""}`} />}
                  className="w-full"
                >
                  {isSpinning ? "Spinning the Chakla..." : "Spin Now"}
                </ChatkareButton>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-4"
                >
                  <div className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-charcoal-ink bg-mango-yellow px-4 py-1.5 font-display text-sm font-extrabold text-[#1A1A1A] shadow-[3px_3px_0px_#1A1A1A]">
                    <Sparkles className="h-4 w-4 text-chatkare-red" />
                    Winner: {winner}!
                  </div>

                  <div className="flex flex-wrap justify-center gap-2.5">
                    <ChatkareButton
                      href={brandData.links.zomato}
                      external
                      variant="red"
                      size="sm"
                      icon={<ExternalLink className="h-3.5 w-3.5" />}
                    >
                      Zomato
                    </ChatkareButton>
                    <ChatkareButton
                      href={brandData.links.swiggy}
                      external
                      variant="orange"
                      size="sm"
                      icon={<ExternalLink className="h-3.5 w-3.5" />}
                    >
                      Swiggy
                    </ChatkareButton>
                    <ChatkareButton
                      href={whatsappUrl}
                      external
                      variant="yellow"
                      size="sm"
                      icon={<ExternalLink className="h-3.5 w-3.5" />}
                    >
                      WhatsApp
                    </ChatkareButton>
                  </div>

                  <button
                    type="button"
                    onClick={handleSpin}
                    className="font-mono text-xs font-bold uppercase underline underline-offset-4 text-charcoal-ink/80 hover:text-chatkare-red cursor-pointer"
                  >
                    Spin Again
                  </button>
                </motion.div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
