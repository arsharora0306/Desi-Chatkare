"use client";

import { motion } from "motion/react";
import { Flame, ShoppingBag, Sparkles } from "lucide-react";
import { ChatkareButton } from "@/components/ui/ChatkareButton";
import { PunjabiBadge } from "@/components/ui/PunjabiBadge";
import { AiMediaSlot } from "@/components/ui/AiMediaSlot";
import { PureVegBadge } from "@/components/ui/PureVegBadge";
import { useOrderBag } from "@/components/ui/OrderBagContext";
import { aiMediaSlots, type AiMediaSlotId } from "@/lib/aiMediaSlots";

export interface SignatureShowcaseSectionProps {
  onOpenOrderModal: () => void;
}

interface ExclusiveComboConfig {
  readonly id: string;
  readonly slotId: AiMediaSlotId;
  readonly badge: string;
  readonly title: string;
  readonly gurmukhi: string;
  readonly pairingNote: string;
  readonly bgClass: string;
  readonly offsetClass: string;
}

const EXCLUSIVE_COMBOS: readonly ExclusiveComboConfig[] = [
  {
    id: "kulcha-lassi-combo",
    slotId: "kulcha-ai",
    badge: "Tandoor + Thanda Combo",
    title: "Amritsari Kulcha & Lassi Combo",
    gurmukhi: "ਕੁਲਚਾ ਤੇ ਲੱਸੀ",
    pairingNote:
      "Crispy butter-brushed Amritsari Kulcha paired with spiced chole and a chilled Patiala Mango Lassi.",
    bgClass: "bg-pure-white",
    offsetClass: "md:translate-y-2",
  },
  {
    id: "chaat-duo-combo",
    slotId: "samosa-chaat-ai",
    badge: "Street Chaat Duo",
    title: "Golgappa + Samosa Chaat Duo",
    gurmukhi: "ਚਾਟ ਦਾ ਜੋੜਾ",
    pairingNote:
      "Double the tangy crunch—crispy Golgappe with teekha pudina pani alongside loaded Samosa Chaat.",
    bgClass: "bg-warm-cream",
    offsetClass: "md:-translate-y-3",
  },
  {
    id: "tikka-chole-feast",
    slotId: "paneer-tikka-ai",
    badge: "Weekend Feast Pairing",
    title: "Paneer Tikka & Dal Makhani Feast",
    gurmukhi: "ਪਨੀਰ ਟਿੱਕਾ ਤੇ ਦਾਲ",
    pairingNote:
      "Char-kissed Paneer Tikka skewers teamed up with slow-simmered Dal Makhani for a full desi spread.",
    bgClass: "bg-pure-white",
    offsetClass: "md:translate-y-2",
  },
] as const;

/**
 * Section 7 — Signature Combo Showcase.
 * Asymmetric editorial spotlight + 3 exclusive combo pairings with Pure Veg badges.
 */
export function SignatureShowcaseSection({
  onOpenOrderModal: _onOpenOrderModal,
}: SignatureShowcaseSectionProps) {
  const { addItem } = useOrderBag();
  const featuredSlot = aiMediaSlots["feast-ai"];

  return (
    <section className="relative border-t border-charcoal-ink/15 bg-gradient-to-br from-masala-orange/90 via-[#ff8b2e]/85 to-mango-yellow/90 py-16 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        {/* Asymmetric Split Spotlight */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="space-y-5 lg:col-span-6"
          >
            <PunjabiBadge
              variant="white"
              tilt="left"
              icon={<Flame className="h-4 w-4 text-chatkare-red" />}
            >
              EXCLUSIVE COMBO PAIRINGS
            </PunjabiBadge>

            <h2 className="font-display text-4xl font-extrabold leading-[0.96] tracking-tight text-[#1A1A1A] sm:text-6xl">
              Combos That Make You Say{" "}
              <span className="text-white drop-shadow-[0_2px_10px_rgba(26,26,26,0.22)]">
                Swaad Aa Gaya!
              </span>
            </h2>

            <p className="max-w-xl text-base font-semibold leading-relaxed text-[#1A1A1A]/90 sm:text-lg">
              Curated street-food pairings crafted for sharing—hot tandoori
              plates, tangy chaat duos, and chilled lassi cheers.
            </p>

            <div data-cursor="order" className="pt-1">
              <ChatkareButton
                variant="dark"
                size="lg"
                onClick={() =>
                  addItem({
                    id: "grand-family-spread",
                    name: "Grand Chatkara Family Spread",
                    gurmukhi: featuredSlot.gurmukhi,
                  })
                }
                icon={<ShoppingBag className="h-5 w-5" />}
              >
                Add Family Spread
              </ChatkareButton>
            </div>
          </motion.div>

          {/* Right Featured Feast Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            data-scroll-object
            data-scroll-speed="-18"
            data-scroll-rotate="-1.5"
            data-mouse-tilt
            data-mouse-shift="10"
            data-mouse-rotate="3"
            className="pop-card-lg bg-warm-cream p-6 sm:p-8 lg:col-span-6"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-gurmukhi text-xl font-extrabold text-chatkare-red">
                {featuredSlot.gurmukhi}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-charcoal-ink/15 bg-pure-white px-3 py-1 font-mono text-[11px] font-bold text-charcoal-ink shadow-sm">
                <Sparkles className="h-3.5 w-3.5 text-masala-orange" />
                House Combo Spotlight
              </span>
            </div>

            <div className="my-5">
              <AiMediaSlot slotId="feast-ai" className="h-56 sm:h-64 w-full" />
            </div>

            <div className="flex items-center gap-2">
              <PureVegBadge />
              <h3 className="font-display text-2xl font-extrabold text-charcoal-ink">
                The Grand Chatkara Family Spread
              </h3>
            </div>
            <p className="mt-1.5 text-sm font-medium text-charcoal-ink/80">
              All-in-one feast pairing smoky tandoori bites, crispy chaat, and
              buttery Punjabi classics.
            </p>
          </motion.div>
        </div>

        {/* 3-Card Row of Exclusive Combo Deals */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {EXCLUSIVE_COMBOS.map((combo, idx) => (
            <motion.article
              key={combo.id}
              data-cursor="dish"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`pop-card flex flex-col justify-between p-5 sm:p-6 ${combo.bgClass} ${combo.offsetClass}`}
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="inline-block rounded-full border border-charcoal-ink bg-mango-yellow px-3 py-0.5 font-mono text-[11px] font-bold text-[#1A1A1A]">
                    {combo.badge}
                  </span>
                  <span className="font-gurmukhi text-base font-extrabold text-chatkare-red">
                    {combo.gurmukhi}
                  </span>
                </div>

                <AiMediaSlot slotId={combo.slotId} className="h-44 w-full" />

                <div className="mt-4 flex items-center gap-2">
                  <PureVegBadge />
                  <h3 className="font-display text-xl font-extrabold text-charcoal-ink">
                    {combo.title}
                  </h3>
                </div>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-charcoal-ink/80">
                  {combo.pairingNote}
                </p>
              </div>

              <div className="mt-5 pt-2">
                <ChatkareButton
                  variant="red"
                  size="sm"
                  onClick={() =>
                    addItem({
                      id: combo.id,
                      name: combo.title,
                      gurmukhi: combo.gurmukhi,
                    })
                  }
                  className="w-full"
                >
                  Order This Combo
                </ChatkareButton>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
