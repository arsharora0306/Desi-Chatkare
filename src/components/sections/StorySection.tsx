"use client";

import { motion } from "motion/react";
import { brandData } from "@/lib/brandData";
import { PunjabiBadge } from "@/components/ui/PunjabiBadge";

const STORY_PILLARS = [
  {
    title: "Chatpata Soul",
    gurmukhi: "ਚਟਪਟਾ ਸਵਾਦ",
    accentBg: "bg-mango-yellow/25",
    badgeVariant: "yellow" as const,
    description:
      "Tangy, zesty, and unapologetically bold. Every spice blend is mixed to wake up your taste buds from the very first crunch.",
    svg: (
      <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
        <circle cx="32" cy="34" r="22" fill="#FFB800" stroke="#181412" strokeWidth="3" />
        <path d="M18 34 Q32 48 46 34" fill="none" stroke="#E62E2D" strokeWidth="4" strokeLinecap="round" />
        <circle cx="25" cy="26" r="3" fill="#181412" />
        <circle cx="39" cy="26" r="3" fill="#181412" />
        <path d="M32 6 L36 14 L32 18 L28 14 Z" fill="#E62E2D" stroke="#181412" strokeWidth="2" />
      </svg>
    ),
  },
  {
    title: "Punjabi Warmth",
    gurmukhi: "ਦਿਲੋਂ ਸਵਾਗਤ",
    accentBg: "bg-chatkare-red/15",
    badgeVariant: "red" as const,
    description:
      "Hospitality that feels like family. Whether you are dropping by with friends or ordering home, you are always welcomed with an Oye Hoye!",
    svg: (
      <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
        <path
          d="M32 54 C32 54 10 40 10 23 C10 15 16 10 23 10 C27.5 10 30.5 12.5 32 15.5 C33.5 12.5 36.5 10 41 10 C48 10 54 15 54 23 C54 40 32 54 32 54 Z"
          fill="#E62E2D"
          stroke="#181412"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <circle cx="23" cy="22" r="3" fill="#FFF8EB" />
      </svg>
    ),
  },
  {
    title: "Feast Together",
    gurmukhi: "ਮਿਲ ਕੇ ਖਾਓ",
    accentBg: "bg-masala-orange/20",
    badgeVariant: "orange" as const,
    description:
      "Street-style favourites, sizzling tandoori platters, and sweet lassi cheers—crafted for sharing loud laughs and second helpings.",
    svg: (
      <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
        <rect x="10" y="34" width="44" height="16" rx="8" fill="#FF6B00" stroke="#181412" strokeWidth="3" />
        <path d="M16 34 C16 20 48 20 48 34" fill="#FFF8EB" stroke="#181412" strokeWidth="3" />
        <path d="M24 14 Q26 8 24 4 M32 12 Q34 6 32 2 M40 14 Q42 8 40 4" fill="none" stroke="#E62E2D" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
] as const;

/**
 * Section 4 — Scene 2: Enter the Punjabi World.
 * Dual-direction infinite marquee ribbons and 3 pop-art storytelling pillars.
 */
export function StorySection() {
  const repeatedExpressions = [...brandData.taglines, ...brandData.taglines];

  return (
    <section id="story" className="relative bg-warm-cream py-6">
      {/* Top Marquee Ribbon (Chatkare Red) */}
      <div className="overflow-hidden border-y-[3px] border-charcoal-ink bg-chatkare-red py-3 text-pure-white">
        <div className="flex w-max animate-marquee-left gap-8 whitespace-nowrap font-display text-base font-extrabold uppercase tracking-wider sm:text-lg">
          {repeatedExpressions.map((phrase, idx) => (
            <span key={`top-${idx}`} className="inline-flex items-center gap-4">
              <span>{phrase}</span>
              <span aria-hidden="true" className="text-mango-yellow">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Center Storytelling Stage */}
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <PunjabiBadge variant="yellow" tilt="left">
            KI GAL AA? • ENTER THE PUNJABI WORLD
          </PunjabiBadge>

          <h2 className="mt-5 font-display text-3xl font-extrabold uppercase leading-[0.98] tracking-tight text-charcoal-ink sm:text-5xl">
            JITHE SWAAD, OTHE CHATKARE!
          </h2>

          <p className="mt-4 text-base font-semibold leading-relaxed text-charcoal-ink/80 sm:text-lg">
            Where bold spices meet joyful street-side energy. No shortcuts, no
            holding back—just pure desi cravings served with full swaad.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {STORY_PILLARS.map((pillar, index) => (
            <motion.article
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="pop-card flex flex-col justify-between rounded-3xl bg-pure-white p-6 sm:p-7"
            >
              <div>
                <div
                  className={`inline-flex h-20 w-20 items-center justify-center rounded-2xl border-[2.5px] border-charcoal-ink ${pillar.accentBg}`}
                >
                  {pillar.svg}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-2xl font-extrabold uppercase text-charcoal-ink">
                    {pillar.title}
                  </h3>
                  <span className="font-gurmukhi text-base font-extrabold text-chatkare-red">
                    {pillar.gurmukhi}
                  </span>
                </div>

                <p className="mt-3 text-sm font-medium leading-relaxed text-charcoal-ink/80 sm:text-base">
                  {pillar.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Bottom Marquee Ribbon (Charcoal Ink) */}
      <div className="overflow-hidden border-y-[3px] border-charcoal-ink bg-charcoal-ink py-3 text-mango-yellow">
        <div className="flex w-max animate-marquee-right gap-8 whitespace-nowrap font-display text-base font-extrabold uppercase tracking-wider sm:text-lg">
          {repeatedExpressions.map((phrase, idx) => (
            <span key={`bot-${idx}`} className="inline-flex items-center gap-4">
              <span>{phrase}</span>
              <span aria-hidden="true" className="text-masala-orange">
                ★
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
