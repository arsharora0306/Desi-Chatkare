"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { MessageCircleHeart } from "lucide-react";
import { brandData } from "@/lib/brandData";
import { PunjabiBadge } from "@/components/ui/PunjabiBadge";

interface MascotMood {
  readonly id: string;
  readonly buttonLabel: string;
  readonly badgeText: string;
  readonly gurmukhi: string;
  readonly speechLine: string;
}

const MASCOT_MOODS: readonly MascotMood[] = [
  {
    id: "oye-hoye",
    buttonLabel: "OYE HOYE!",
    badgeText: "PURE EXCITEMENT!",
    gurmukhi: "ਓਏ ਹੋਏ! ਮਜ਼ਾ ਆ ਗਿਆ!",
    speechLine:
      "Oye Hoye! One whiff of our hot masala tadka and the whole street knows it’s feast time!",
  },
  {
    id: "chakh-lo",
    buttonLabel: "CHAKH LO JI!",
    badgeText: "TASTE TEST TIME!",
    gurmukhi: "ਚੱਖ ਲਓ ਜੀ! ਤਿਆਰ ਹੈ!",
    speechLine:
      "Chakh Lo Ji! Grab a crisp gol gappa or a buttery kulcha—fresh off the counter just for you!",
  },
  {
    id: "swaad-aa-gaya",
    buttonLabel: "SWAAD AA GAYA!",
    badgeText: "FULL CHATKARA!",
    gurmukhi: "ਸਵਾਦ ਆ ਗਿਆ ਜੀ!",
    speechLine:
      "Swaad Aa Gaya! That unmistakable smile after the very first tangy, spicy bite.",
  },
  {
    id: "ki-gal-aa",
    buttonLabel: "KI GAL AA?",
    badgeText: "DIL-SE GREETING!",
    gurmukhi: "ਕੀ ਗੱਲ ਆ? ਆਓ ਬੈਠੋ ਜੀ!",
    speechLine:
      "Ki Gal Aa? Bring your crew, pull up a seat, and let’s turn today into a Desi Chatkare celebration!",
  },
] as const;

/**
 * Section 10 — Chef Mascot Experience.
 * Interactive stage with the official 3D Chef Mascot (object-contain, zero distortion)
 * and mood buttons updating an animated speech bubble, Gurmukhi line, and pop-art badge.
 */
export function MascotExperienceSection() {
  const [activeMoodId, setActiveMoodId] = useState<string>(MASCOT_MOODS[0].id);

  const activeMood =
    MASCOT_MOODS.find((mood) => mood.id === activeMoodId) ?? MASCOT_MOODS[0];

  return (
    <section className="relative border-t-[3px] border-charcoal-ink bg-mango-yellow py-16 sm:py-24 halftone-bg">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="pop-card-lg grid items-center gap-10 rounded-[2rem] bg-warm-cream p-6 sm:p-10 lg:grid-cols-12">
          {/* Left: Official Chef Mascot (strictly object-contain, never distorted/cropped) */}
          <div className="relative mx-auto flex w-full max-w-sm items-center justify-center rounded-3xl border-[3px] border-charcoal-ink bg-pure-white p-4 shadow-[6px_6px_0px_#181412] lg:col-span-5">
            <div className="relative aspect-square w-full">
              <Image
                src={brandData.assets.chefMascot}
                alt={`${brandData.name} official Chef Mascot`}
                fill
                sizes="(max-width: 768px) 85vw, 360px"
                className="object-contain p-2"
              />
            </div>
          </div>

          {/* Right: Interactive Mood Controls & Animated Speech Bubble */}
          <div className="space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <PunjabiBadge
                variant="red"
                tilt="left"
                icon={<MessageCircleHeart className="h-4 w-4" />}
              >
                CHEF MASCOT EXPERIENCE
              </PunjabiBadge>
            </div>

            <h2 className="font-display text-3xl font-extrabold uppercase leading-none tracking-tight text-charcoal-ink sm:text-5xl">
              TAP A MOOD, HEAR THE CHEF!
            </h2>

            {/* Mood Selector Buttons */}
            <div
              role="tablist"
              aria-label="Chef Mascot mood selector"
              className="flex flex-wrap gap-2.5"
            >
              {MASCOT_MOODS.map((mood) => {
                const isSelected = mood.id === activeMood.id;
                return (
                  <button
                    key={mood.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveMoodId(mood.id)}
                    className={[
                      "rounded-full border-[3px] border-charcoal-ink px-4 py-2 font-display text-xs sm:text-sm font-extrabold uppercase tracking-wide transition-all cursor-pointer",
                      "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-chatkare-red",
                      isSelected
                        ? "bg-chatkare-red text-pure-white shadow-[4px_4px_0px_#181412] -translate-y-0.5"
                        : "bg-pure-white text-charcoal-ink shadow-[2px_2px_0px_#181412] hover:bg-mango-yellow",
                    ].join(" ")}
                  >
                    {mood.buttonLabel}
                  </button>
                );
              })}
            </div>

            {/* Animated Speech Bubble */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMood.id}
                role="tabpanel"
                initial={{ opacity: 0, y: 12, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.97 }}
                transition={{ type: "spring", stiffness: 360, damping: 26 }}
                className="pop-card relative rounded-3xl bg-pure-white p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <PunjabiBadge variant="yellow" tilt="left">
                    {activeMood.badgeText}
                  </PunjabiBadge>
                  <span className="font-gurmukhi text-xl font-extrabold text-chatkare-red sm:text-2xl">
                    {activeMood.gurmukhi}
                  </span>
                </div>

                <p className="mt-4 text-base font-semibold leading-relaxed text-charcoal-ink sm:text-lg">
                  &ldquo;{activeMood.speechLine}&rdquo;
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
