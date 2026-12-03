"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "motion/react";
import { Flame, ShoppingBag } from "lucide-react";
import { ChatkareButton } from "@/components/ui/ChatkareButton";
import { PunjabiBadge } from "@/components/ui/PunjabiBadge";

const Chatkara3DStage = dynamic(
  () =>
    import("@/components/three/Chatkara3DStage").then(
      (mod) => mod.Chatkara3DStage,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[340px] w-full items-center justify-center rounded-2xl border-[3px] border-charcoal-ink bg-warm-cream sm:h-[380px]">
        <span className="font-display text-sm font-extrabold uppercase tracking-wider text-charcoal-ink/70">
          Loading 3D Platter...
        </span>
      </div>
    ),
  },
);

export interface FoodDiscoverySectionProps {
  onOpenOrderModal: () => void;
}

interface FlavourMood {
  readonly id: string;
  readonly label: string;
  readonly gurmukhi: string;
  readonly badgeText: string;
  readonly headline: string;
  readonly description: string;
  readonly spiceLevel: number; // 1 to 5
  readonly notes: readonly string[];
  readonly accentBg: string;
}

const FLAVOUR_MOODS: readonly FlavourMood[] = [
  {
    id: "chatpata",
    label: "Chatpata & Tangy",
    gurmukhi: "ਚਟਪਟਾ ਸਵਾਦ",
    badgeText: "ZINGY CRUNCH!",
    headline: "Crisp, Tangy & Bursting With Zing",
    description:
      "Tamarind zing, mint freshness, crispy puris, and playful chaat masala that dances on your tongue with every spoonful.",
    spiceLevel: 4,
    notes: ["Mint & Tamarind Kick", "Crispy Crunch", "Chaat Masala Magic"],
    accentBg: "bg-mango-yellow/30",
  },
  {
    id: "tandoori",
    label: "Smoky Tandoori",
    gurmukhi: "ਤੰਦੂਰੀ ਧੂਆਂ",
    badgeText: "CHARCOAL FIRE!",
    headline: "Char-Kissed, Bold & Sizzling Hot",
    description:
      "Marinades packed with roasted spices, smoky tandoor char, and fiery masala heat made for serious street-food lovers.",
    spiceLevel: 5,
    notes: ["Smoky Char", "Roasted Spice Rub", "Sizzling Platter"],
    accentBg: "bg-chatkare-red/20",
  },
  {
    id: "buttery",
    label: "Rich & Buttery",
    gurmukhi: "ਮੱਖਣ ਮਲਾਈ",
    badgeText: "DIL KHUSH!",
    headline: "Velvety, Comforting & Full Punjabi",
    description:
      "Slow-simmered gravies finished with generous makkhan and aromatic whole spices—pure comfort that makes you say Swaad Aa Gaya!",
    spiceLevel: 3,
    notes: ["Creamy Makkhan", "Slow-Simmered", "Warm Whole Spices"],
    accentBg: "bg-masala-orange/20",
  },
  {
    id: "thanda",
    label: "Thanda & Meetha",
    gurmukhi: "ਠੰਡਾ ਤੇ ਮਿੱਠਾ",
    badgeText: "COOL REFRESH!",
    headline: "Chilled, Creamy & Sweetly Satisfying",
    description:
      "Thick, frothy lassi and chilled sweet treats to cool down the masala kick and end your feast on a joyful high note.",
    spiceLevel: 1,
    notes: ["Chilled & Frothy", "Sweet Finish", "Cardamom Kiss"],
    accentBg: "bg-warm-cream",
  },
] as const;

function MoodArtwork({ moodId }: { moodId: string }) {
  switch (moodId) {
    case "tandoori":
      return (
        <svg viewBox="0 0 180 180" className="h-44 w-44" aria-hidden="true">
          <circle cx="90" cy="90" r="76" fill="#E62E2D" stroke="#181412" strokeWidth="4" />
          <path d="M50 115 L130 65" stroke="#181412" strokeWidth="7" strokeLinecap="round" />
          <rect x="64" y="82" width="24" height="22" rx="6" transform="rotate(-32 76 93)" fill="#FFB800" stroke="#181412" strokeWidth="3" />
          <rect x="92" y="65" width="24" height="22" rx="6" transform="rotate(-32 104 76)" fill="#FF6B00" stroke="#181412" strokeWidth="3" />
          <path d="M65 50 Q72 35 64 24 M92 42 Q99 28 91 18" fill="none" stroke="#FFF8EB" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case "buttery":
      return (
        <svg viewBox="0 0 180 180" className="h-44 w-44" aria-hidden="true">
          <circle cx="90" cy="90" r="76" fill="#FF6B00" stroke="#181412" strokeWidth="4" />
          <path d="M40 96 C40 132 140 132 140 96 Z" fill="#FFF8EB" stroke="#181412" strokeWidth="4" />
          <ellipse cx="90" cy="96" rx="50" ry="14" fill="#E62E2D" stroke="#181412" strokeWidth="4" />
          <rect x="76" y="84" width="28" height="16" rx="4" fill="#FFB800" stroke="#181412" strokeWidth="3" />
        </svg>
      );
    case "thanda":
      return (
        <svg viewBox="0 0 180 180" className="h-44 w-44" aria-hidden="true">
          <circle cx="90" cy="90" r="76" fill="#FFB800" stroke="#181412" strokeWidth="4" />
          <path d="M62 56 L118 56 L108 136 L72 136 Z" fill="#FFF8EB" stroke="#181412" strokeWidth="4" strokeLinejoin="round" />
          <ellipse cx="90" cy="56" rx="28" ry="8" fill="#FFFFFF" stroke="#181412" strokeWidth="3" />
          <path d="M102 52 L118 28" stroke="#E62E2D" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 180 180" className="h-44 w-44" aria-hidden="true">
          <circle cx="90" cy="90" r="76" fill="#FFB800" stroke="#181412" strokeWidth="4" />
          <circle cx="66" cy="98" r="24" fill="#FF6B00" stroke="#181412" strokeWidth="4" />
          <circle cx="114" cy="98" r="24" fill="#FF6B00" stroke="#181412" strokeWidth="4" />
          <circle cx="90" cy="68" r="26" fill="#E62E2D" stroke="#181412" strokeWidth="4" />
          <circle cx="90" cy="68" r="10" fill="#FFF8EB" stroke="#181412" strokeWidth="3" />
        </svg>
      );
  }
}

/**
 * Section 5 — Scene 3: The Craving Begins.
 * Interactive flavour-mood explorer with animated Motion craving card.
 */
export function FoodDiscoverySection({
  onOpenOrderModal,
}: FoodDiscoverySectionProps) {
  const [selectedId, setSelectedId] = useState<string>(FLAVOUR_MOODS[0].id);

  const activeMood =
    FLAVOUR_MOODS.find((mood) => mood.id === selectedId) ?? FLAVOUR_MOODS[0];

  return (
    <section
      id="cravings"
      className="relative bg-pure-white py-16 sm:py-24 halftone-bg"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <PunjabiBadge variant="orange" tilt="left">
              CHAKH LO JI! • PICK YOUR MOOD
            </PunjabiBadge>
            <h2 className="mt-4 font-display text-3xl font-extrabold uppercase leading-none tracking-tight text-charcoal-ink sm:text-5xl">
              THE CRAVING BEGINS
            </h2>
          </div>
          <p className="max-w-md text-sm font-semibold text-charcoal-ink/75 sm:text-base">
            Tap a flavour mood below to explore what your taste buds are calling
            for today.
          </p>
        </div>

        {/* Flavour Mood Selector Tabs */}
        <div
          role="tablist"
          aria-label="Flavour mood selector"
          className="mt-8 flex flex-wrap gap-3"
        >
          {FLAVOUR_MOODS.map((mood) => {
            const isActive = mood.id === activeMood.id;
            return (
              <button
                key={mood.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedId(mood.id)}
                className={[
                  "rounded-full border-[3px] border-charcoal-ink px-5 py-2.5 font-display text-sm font-extrabold uppercase tracking-wide transition-all cursor-pointer",
                  "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mango-yellow",
                  isActive
                    ? "bg-chatkare-red text-pure-white shadow-[5px_5px_0px_#181412] -translate-y-0.5"
                    : "bg-warm-cream text-charcoal-ink shadow-[3px_3px_0px_#181412] hover:bg-mango-yellow",
                ].join(" ")}
              >
                {mood.label}
              </button>
            );
          })}
        </div>

        {/* Animated Interactive Craving Card */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMood.id}
              role="tabpanel"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              className="pop-card-lg grid items-center gap-8 rounded-3xl bg-warm-cream p-6 sm:p-10 lg:grid-cols-12"
            >
              {/* Stylized Pop-Art Food Graphic */}
              <div
                className={`flex items-center justify-center rounded-2xl border-[3px] border-charcoal-ink p-6 lg:col-span-5 ${activeMood.accentBg}`}
              >
                <MoodArtwork moodId={activeMood.id} />
              </div>

              {/* Flavour Details */}
              <div className="space-y-5 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <PunjabiBadge variant="yellow" tilt="left">
                    {activeMood.badgeText}
                  </PunjabiBadge>
                  <span className="font-gurmukhi text-xl font-extrabold text-chatkare-red">
                    {activeMood.gurmukhi}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-extrabold uppercase leading-tight text-charcoal-ink sm:text-4xl">
                  {activeMood.headline}
                </h3>

                <p className="text-base font-medium leading-relaxed text-charcoal-ink/85 sm:text-lg">
                  {activeMood.description}
                </p>

                {/* Spice-Kick Meter */}
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-display text-xs font-extrabold uppercase tracking-wider text-charcoal-ink">
                    Spice Kick:
                  </span>
                  <div
                    className="flex items-center gap-1"
                    aria-label={`Spice kick ${activeMood.spiceLevel} out of 5`}
                  >
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Flame
                        key={idx}
                        className={`h-5 w-5 ${
                          idx < activeMood.spiceLevel
                            ? "fill-chatkare-red text-charcoal-ink"
                            : "text-charcoal-ink/25"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Flavour Notes */}
                <div className="flex flex-wrap gap-2">
                  {activeMood.notes.map((note) => (
                    <span
                      key={note}
                      className="rounded-full border-2 border-charcoal-ink bg-pure-white px-3.5 py-1 text-xs font-bold uppercase tracking-wide text-charcoal-ink"
                    >
                      {note}
                    </span>
                  ))}
                </div>

                <div className="pt-2">
                  <ChatkareButton
                    variant="red"
                    size="lg"
                    onClick={onOpenOrderModal}
                    icon={<ShoppingBag className="h-5 w-5" />}
                  >
                    Order This Craving
                  </ChatkareButton>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Interactive 3D Food Showcase */}
        <div
          data-scroll-object
          data-scroll-speed="-16"
          data-scroll-scale="1.01"
          className="mt-10 pop-card-lg rounded-3xl bg-pure-white p-5 sm:p-8"
        >
          <div className="mb-5 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-2xl font-extrabold uppercase text-charcoal-ink sm:text-3xl">
                Interactive 3D Chatkara Platter
              </h3>
              <p className="text-sm font-semibold text-charcoal-ink/75">
                Spin the platter to inspect our stylized Golgappa puris, Mint
                &amp; Tamarind chutneys, and floating chillies.
              </p>
            </div>
            <PunjabiBadge variant="yellow" tilt="right">
              3D STREET-FOOD STAGE
            </PunjabiBadge>
          </div>
          <Chatkara3DStage />
        </div>
      </div>
    </section>
  );
}
