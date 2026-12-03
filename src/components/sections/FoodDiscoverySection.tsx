"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Flame, ShoppingBag } from "lucide-react";
import { ChatkareButton } from "@/components/ui/ChatkareButton";
import { PunjabiBadge } from "@/components/ui/PunjabiBadge";
import { AiMediaSlot } from "@/components/ui/AiMediaSlot";
import { useOrderBag } from "@/components/ui/OrderBagContext";
import type { AiMediaSlotId } from "@/lib/aiMediaSlots";

export interface FoodDiscoverySectionProps {
  onOpenOrderModal: () => void;
}

interface FlavourMood {
  readonly id: string;
  readonly slotId: AiMediaSlotId;
  readonly dishName: string;
  readonly label: string;
  readonly gurmukhi: string;
  readonly badgeText: string;
  readonly headline: string;
  readonly description: string;
  readonly spiceLevel: number; // 1 to 5
  readonly notes: readonly string[];
}

const FLAVOUR_MOODS: readonly FlavourMood[] = [
  {
    id: "chatpata",
    slotId: "samosa-chaat-ai",
    dishName: "Chatpata Samosa Chaat",
    label: "Chatpata & Tangy",
    gurmukhi: "ਚਟਪਟਾ ਸਵਾਦ",
    badgeText: "ZINGY CRUNCH!",
    headline: "Crisp, Tangy & Bursting With Zing",
    description:
      "Tamarind zing, mint freshness, crispy puris, and playful chaat masala that dances on your tongue with every spoonful.",
    spiceLevel: 4,
    notes: ["Mint & Tamarind Kick", "Crispy Crunch", "Chaat Masala Magic"],
  },
  {
    id: "tandoori",
    slotId: "paneer-tikka-ai",
    dishName: "Smoky Paneer Tikka",
    label: "Smoky Tandoori",
    gurmukhi: "ਤੰਦੂਰੀ ਧੂਆਂ",
    badgeText: "CHARCOAL FIRE!",
    headline: "Char-Kissed, Bold & Sizzling Hot",
    description:
      "Marinades packed with roasted spices, smoky tandoor char, and fiery masala heat made for serious street-food lovers.",
    spiceLevel: 5,
    notes: ["Smoky Char", "Roasted Spice Rub", "Sizzling Platter"],
  },
  {
    id: "buttery",
    slotId: "dal-makhani-ai",
    dishName: "Dal Makhani",
    label: "Rich & Buttery",
    gurmukhi: "ਮੱਖਣ ਮਲਾਈ",
    badgeText: "DIL KHUSH!",
    headline: "Velvety, Comforting & Full Punjabi",
    description:
      "Slow-simmered gravies finished with generous makkhan and aromatic whole spices—pure comfort that makes you say Swaad Aa Gaya!",
    spiceLevel: 3,
    notes: ["Creamy Makkhan", "Slow-Simmered", "Warm Whole Spices"],
  },
  {
    id: "thanda",
    slotId: "mango-lassi-ai",
    dishName: "Patiala Mango Lassi",
    label: "Thanda & Meetha",
    gurmukhi: "ਠੰਡਾ ਤੇ ਮਿੱਠਾ",
    badgeText: "COOL REFRESH!",
    headline: "Chilled, Creamy & Sweetly Satisfying",
    description:
      "Thick, frothy lassi and chilled sweet treats to cool down the masala kick and end your feast on a joyful high note.",
    spiceLevel: 1,
    notes: ["Chilled & Frothy", "Sweet Finish", "Cardamom Kiss"],
  },
] as const;

/**
 * Section 5 — Scene 3: The Craving Begins.
 * Interactive flavour-mood explorer with animated Motion craving card.
 */
export function FoodDiscoverySection({
  onOpenOrderModal: _onOpenOrderModal,
}: FoodDiscoverySectionProps) {
  const { addItem } = useOrderBag();
  const [selectedId, setSelectedId] = useState<string>(FLAVOUR_MOODS[0].id);

  const activeMood =
    FLAVOUR_MOODS.find((mood) => mood.id === selectedId) ?? FLAVOUR_MOODS[0];

  return (
    <section
      id="cravings"
      className="scroll-mt-28 relative bg-pure-white py-16 sm:py-24 halftone-bg"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <PunjabiBadge variant="orange" tilt="left">
              CHAKH LO JI! • PICK YOUR MOOD
            </PunjabiBadge>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-none tracking-tight text-charcoal-ink sm:text-5xl">
              The Craving{" "}
              <span className="font-editorial italic text-chatkare-red">
                Begins
              </span>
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
                  "rounded-full border border-charcoal-ink/15 px-5 py-2.5 font-display text-sm font-bold tracking-tight transition-all cursor-pointer",
                  "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mango-yellow/60",
                  isActive
                    ? "bg-chatkare-red text-pure-white shadow-[0_10px_24px_-10px_rgba(230,46,45,0.6)] -translate-y-0.5"
                    : "bg-warm-cream text-charcoal-ink hover:bg-mango-yellow/35",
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
              className="pop-card-lg grid items-center gap-8 rounded-[2rem] bg-warm-cream p-6 sm:p-10 lg:grid-cols-12"
            >
              {/* Real Food Photo */}
              <div className="lg:col-span-5">
                <AiMediaSlot
                  slotId={activeMood.slotId}
                  className="h-64 sm:h-72 w-full"
                />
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
                    onClick={() =>
                      addItem({
                        id: activeMood.id,
                        name: activeMood.dishName,
                        gurmukhi: activeMood.gurmukhi,
                      })
                    }
                    icon={<ShoppingBag className="h-5 w-5" />}
                  >
                    Order This Craving
                  </ChatkareButton>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
