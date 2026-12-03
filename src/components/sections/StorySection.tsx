"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { HeartHandshake, Sparkles, UtensilsCrossed } from "lucide-react";
import { brandData } from "@/lib/brandData";
import { PunjabiBadge } from "@/components/ui/PunjabiBadge";
import { useTheme } from "@/components/ui/ThemeProvider";

const STORY_PILLARS = [
  {
    number: "01",
    title: "CHATPATA SOUL",
    gurmukhi: "ਚਟਪਟਾ ਸਵਾਦ",
    icon: Sparkles,
    accentBg: "bg-mango-yellow/25 text-charcoal-ink",
    description:
      "Tangy, zesty, and unapologetically bold. Every spice blend is mixed to wake up your taste buds from the very first crunch.",
  },
  {
    number: "02",
    title: "PUNJABI WARMTH",
    gurmukhi: "ਦਿਲੋਂ ਸਵਾਗਤ",
    icon: HeartHandshake,
    accentBg: "bg-chatkare-red/15 text-chatkare-red",
    description:
      "Hospitality that feels like family. Whether you are dropping by with friends or ordering home, you are always welcomed with an Oye Hoye!",
  },
  {
    number: "03",
    title: "FEAST TOGETHER",
    gurmukhi: "ਮਿਲ ਕੇ ਖਾਓ",
    icon: UtensilsCrossed,
    accentBg: "bg-masala-orange/20 text-masala-orange",
    description:
      "Street-style favourites, sizzling tandoori platters, and sweet lassi cheers—crafted for sharing loud laughs and second helpings.",
  },
] as const;

function VelocityMarquee({
  phrases,
  baseVelocity,
  starColorClass,
}: {
  phrases: readonly string[];
  baseVelocity: number;
  starColorClass: string;
}) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4], {
    clamp: false,
  });
  const skewX = useTransform(smoothVelocity, [-1200, 1200], [-6, 6]);
  const directionFactor = useRef(1);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  }, []);

  useAnimationFrame((_, delta) => {
    if (reducedMotion) return;
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);
    const vf = velocityFactor.get();
    if (vf < 0) directionFactor.current = -1;
    else if (vf > 0) directionFactor.current = 1;
    moveBy += directionFactor.current * moveBy * Math.min(Math.abs(vf), 4);

    let next = baseX.get() + moveBy;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  return (
    <motion.div
      style={reducedMotion ? undefined : { x, skewX }}
      className="flex w-max gap-8 whitespace-nowrap font-display text-base font-extrabold uppercase tracking-wider sm:text-lg"
    >
      {phrases.map((phrase, idx) => (
        <span key={idx} className="inline-flex items-center gap-4">
          <span>{phrase}</span>
          <span aria-hidden="true" className={starColorClass}>
            ✦
          </span>
        </span>
      ))}
    </motion.div>
  );
}

/**
 * Section 4 — Scene 2: Enter the Punjabi World.
 * Scroll-velocity reactive marquee ribbons and 3 symmetric, emoji-free, high-contrast storytelling cards.
 */
export function StorySection() {
  const { theme } = useTheme();
  const isNight = theme === "night";
  const repeatedExpressions = [
    ...brandData.taglines,
    ...brandData.taglines,
    ...brandData.taglines,
    ...brandData.taglines,
  ];

  return (
    <section id="story" className="scroll-mt-28 relative bg-warm-cream py-6">
      {/* Top Velocity Marquee Ribbon (Chatkare Red) */}
      <div className="overflow-hidden border-y-[1.5px] border-charcoal-ink bg-chatkare-red py-3 text-white">
        <VelocityMarquee
          phrases={repeatedExpressions}
          baseVelocity={-2.8}
          starColorClass="text-mango-yellow"
        />
      </div>

      {/* Center Storytelling Stage */}
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <PunjabiBadge variant="yellow" tilt="left">
            KI GAL AA? • ENTER THE PUNJABI WORLD
          </PunjabiBadge>

          <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.02] tracking-tight text-charcoal-ink sm:text-5xl">
            Jithe Swaad,{" "}
            <span className="font-editorial italic text-chatkare-red">
              Othe Chatkare!
            </span>
          </h2>

          <p className="mt-4 text-base font-semibold leading-relaxed text-charcoal-ink/80 sm:text-lg">
            Where bold spices meet joyful street-side energy. No shortcuts, no
            holding back—just pure desi cravings served with full swaad.
          </p>
        </div>

        {/* Symmetric 3-Card Grid */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-4 md:grid-cols-3 md:gap-6">
          {STORY_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.number}
                className={[
                  "flex flex-col justify-between rounded-[20px] border p-5 sm:p-8 translate-y-0",
                  "motion-safe:hover:-translate-y-1.5 transition-all duration-300",
                  isNight
                    ? "bg-[#1E1916] border-amber-500/25 hover:border-amber-400/60 shadow-[inset_0_1px_0_0_rgba(251,191,36,0.22),0_18px_44px_-18px_rgba(0,0,0,0.45)]"
                    : "bg-pure-white border-charcoal-ink/10 shadow-[0_18px_44px_-18px_rgba(28,25,23,0.14)]",
                ].join(" ")}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-bold uppercase tracking-widest text-chatkare-red">
                      {pillar.number}
                    </span>
                    <div
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${pillar.accentBg}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <h3
                    className={`mt-5 font-display text-lg sm:text-xl font-extrabold uppercase tracking-tight ${
                      isNight ? "text-stone-100" : "text-charcoal-ink"
                    }`}
                  >
                    {pillar.title}
                  </h3>
                  <p className="mt-1 font-gurmukhi text-base font-extrabold text-chatkare-red">
                    {pillar.gurmukhi}
                  </p>

                  <p
                    className={`mt-3 text-sm sm:text-base font-medium leading-relaxed ${
                      isNight ? "text-stone-200" : "text-charcoal-ink/80"
                    }`}
                  >
                    {pillar.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Bottom Velocity Marquee Ribbon (Charcoal Ink) */}
      <div className="overflow-hidden border-y-[1.5px] border-charcoal-ink bg-[#1A1A1A] py-3 text-mango-yellow">
        <VelocityMarquee
          phrases={repeatedExpressions}
          baseVelocity={2.8}
          starColorClass="text-masala-orange"
        />
      </div>
    </section>
  );
}
