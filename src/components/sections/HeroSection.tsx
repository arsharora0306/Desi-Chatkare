"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { ArrowDownRight, ExternalLink, ShoppingBag, Sparkles } from "lucide-react";
import { brandData } from "@/lib/brandData";
import { ChatkareButton } from "@/components/ui/ChatkareButton";
import { PunjabiBadge } from "@/components/ui/PunjabiBadge";
import { BackgroundVideoSlideshow } from "@/components/ui/BackgroundVideoSlideshow";
import { useTheme } from "@/components/ui/ThemeProvider";

export interface HeroSectionProps {
  onOpenOrderModal: () => void;
}

const EMBER_PARTICLES = [
  { left: "12%", top: "74%", size: 8, delay: 0, duration: 4.4 },
  { left: "26%", top: "82%", size: 6, delay: 0.9, duration: 3.8 },
  { left: "44%", top: "78%", size: 10, delay: 0.4, duration: 5.0 },
  { left: "62%", top: "86%", size: 7, delay: 1.3, duration: 4.2 },
  { left: "78%", top: "72%", size: 9, delay: 0.6, duration: 4.6 },
  { left: "89%", top: "80%", size: 6, delay: 1.7, duration: 3.9 },
] as const;

/**
 * Section 3 — Scene 1: The Grand Welcome.
 * Full-bleed min-h-[88vh] video hero with directional left-to-right readability gradient
 * leaving the right ~60% open so food textures shine cleanly.
 */
export function HeroSection({ onOpenOrderModal }: HeroSectionProps) {
  const { theme } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const showEmbers = theme === "night" && inView && !reducedMotion;

  // Pointer-tracking 3D parallax (desktop fine pointer only)
  const rawShiftX = useMotionValue(0);
  const rawShiftY = useMotionValue(0);
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const shiftX = useSpring(rawShiftX, { stiffness: 180, damping: 24 });
  const shiftY = useSpring(rawShiftY, { stiffness: 180, damping: 24 });
  const tiltX = useSpring(rawTiltX, { stiffness: 180, damping: 24 });
  const tiltY = useSpring(rawTiltY, { stiffness: 180, damping: 24 });

  const handleHeroMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (reducedMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawShiftX.set(nx * 24);
    rawShiftY.set(ny * 18);
    rawTiltX.set(-ny * 6);
    rawTiltY.set(nx * 6);
  };

  const handleHeroMouseLeave = () => {
    rawShiftX.set(0);
    rawShiftY.set(0);
    rawTiltX.set(0);
    rawTiltY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
      aria-label="Welcome to Desi Chatkare"
      className="relative flex min-h-[88vh] items-center overflow-hidden bg-warm-cream py-16 sm:py-24"
    >
      {/* One-by-One Vibrant Background Video Slideshow */}
      <BackgroundVideoSlideshow intervalMs={6000} />

      {/* Directional Left-to-Right Readability Gradient Scrim */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-colors duration-300 ${
          theme === "night"
            ? "bg-gradient-to-r from-[#14100C]/90 via-[#14100C]/55 to-transparent"
            : "bg-gradient-to-r from-[#FAF5EB] via-[#FAF5EB]/85 to-transparent"
        }`}
      />

      {/* Night Tandoor Floating Glowing Ember Particles */}
      {showEmbers && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
        >
          {EMBER_PARTICLES.map((ember, idx) => (
            <motion.span
              key={idx}
              style={{
                left: ember.left,
                top: ember.top,
                width: ember.size,
                height: ember.size,
              }}
              initial={{ opacity: 0, y: 0 }}
              animate={{
                opacity: [0, 0.85, 0],
                y: [-10, -140],
                x: [0, idx % 2 === 0 ? 18 : -18],
              }}
              transition={{
                duration: ember.duration,
                delay: ember.delay,
                repeat: Infinity,
                ease: "easeOut",
              }}
              className="absolute rounded-full bg-masala-orange shadow-[0_0_14px_4px_rgba(255,184,0,0.65)]"
            />
          ))}
        </div>
      )}

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Left ~45% Editorial Typography & CTAs */}
          <div className="flex flex-col items-start gap-5 lg:col-span-6">
            {/* Eyebrow Badge + Vintage Ink Stamp */}
            <div className="flex flex-wrap items-center gap-3">
              <PunjabiBadge
                variant="red"
                tilt="left"
                icon={<Sparkles className="h-4 w-4" />}
              >
                FULL DESI • FULL CHATKARA
              </PunjabiBadge>

              <svg
                viewBox="0 0 140 44"
                className="h-10 w-32 -rotate-3 text-chatkare-red/90"
                aria-label="Kharar 100% Desi Stamp"
              >
                <rect
                  x="2"
                  y="2"
                  width="136"
                  height="40"
                  rx="8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray="4 2"
                />
                <text
                  x="70"
                  y="26"
                  textAnchor="middle"
                  fill="currentColor"
                  fontSize="11"
                  fontWeight="800"
                  letterSpacing="1.2"
                >
                  KHARAR • 100% DESI
                </text>
              </svg>
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-3xl font-extrabold leading-[0.98] tracking-tight text-charcoal-ink sm:text-5xl lg:text-6xl">
                Oye Hoye!{" "}
                <span className="relative inline-block font-editorial italic text-chatkare-red">
                  Swagat Hai Ji!
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 260 18"
                    className="mt-1 h-3.5 w-full text-mango-yellow"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M3 12 Q 35 3, 68 11 T 132 10 T 196 11 T 257 8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              <p className="font-gurmukhi text-2xl font-bold text-charcoal-ink/90 sm:text-3xl">
                ਓਏ ਹੋਏ! ਸਵਾਗਤ ਹੈ ਜੀ!
              </p>
            </div>

            <p className="max-w-lg text-base font-semibold leading-relaxed text-charcoal-ink/85 sm:text-lg">
              Pull up a chair and bring your biggest appetite. From tangy chaat
              kicks to smoky tandoori plates, every bite at{" "}
              <span className="font-extrabold text-chatkare-red">
                {brandData.name}
              </span>{" "}
              celebrates bold Punjabi flavour and warm dil-se hospitality.
            </p>

            {/* Primary & Delivery CTAs */}
            <div data-cursor="order" className="grid w-full grid-cols-2 gap-2.5 pt-2 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-3">
              <ChatkareButton
                variant="red"
                size="md"
                onClick={onOpenOrderModal}
                icon={<ShoppingBag className="h-4 w-4" />}
                className="w-full sm:w-auto px-4 py-2.5 text-xs sm:px-5 sm:text-base"
              >
                Order Now
              </ChatkareButton>

              <ChatkareButton
                variant="cream"
                size="md"
                href="#menu"
                icon={<ArrowDownRight className="h-4 w-4" />}
                className="w-full sm:w-auto px-4 py-2.5 text-xs sm:px-5 sm:text-base"
              >
                Explore Menu
              </ChatkareButton>

              <ChatkareButton
                variant="yellow"
                size="md"
                href={brandData.links.zomato}
                external
                icon={<ExternalLink className="h-4 w-4" />}
                className="w-full sm:w-auto px-4 py-2.5 text-xs sm:text-base"
              >
                Zomato
              </ChatkareButton>

              <ChatkareButton
                variant="orange"
                size="md"
                href={brandData.links.swiggy}
                external
                icon={<ExternalLink className="h-4 w-4" />}
                className="w-full sm:w-auto px-4 py-2.5 text-xs sm:text-base"
              >
                Swiggy
              </ChatkareButton>
            </div>
          </div>

          {/* Right ~55%: Open space for the vibrant video + pointer-reactive floating stickers */}
          <motion.div
            style={
              reducedMotion
                ? undefined
                : {
                    x: shiftX,
                    y: shiftY,
                    rotateX: tiltX,
                    rotateY: tiltY,
                    transformPerspective: 900,
                  }
            }
            className="hidden lg:flex lg:col-span-6 lg:min-h-[340px] lg:flex-col lg:items-end lg:justify-between lg:py-4"
          >
            <div
              data-scroll-object
              data-scroll-speed="-20"
              data-scroll-rotate="-4"
            >
              <PunjabiBadge variant="yellow" tilt="left">
                CHAKH LO JI!
              </PunjabiBadge>
            </div>

            <div
              data-scroll-object
              data-scroll-speed="-14"
              data-scroll-rotate="4"
            >
              <PunjabiBadge variant="orange" tilt="right">
                SWAAD AA GAYA!
              </PunjabiBadge>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
