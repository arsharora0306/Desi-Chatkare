"use client";

import { motion } from "motion/react";
import { Flame, ShoppingBag, Sparkles } from "lucide-react";
import { ChatkareButton } from "@/components/ui/ChatkareButton";
import { PunjabiBadge } from "@/components/ui/PunjabiBadge";

export interface SignatureShowcaseSectionProps {
  onOpenOrderModal: () => void;
}

const SIGNATURE_ROW = [
  {
    title: "Tandoori Chaap Platter",
    gurmukhi: "ਤੰਦੂਰੀ ਚਾਪ",
    description:
      "Char-roasted soya chaap tossed in butter, lemon, and secret chatkara masala.",
    badge: "Smoky Favourite",
    bgClass: "bg-pure-white",
  },
  {
    title: "Special Chaat Platter",
    gurmukhi: "ਸਪੈਸ਼ਲ ਚਾਟ",
    description:
      "A joyful explosion of crispy papdi, tangy chutneys, pomegranate & sev.",
    badge: "Crowd Puller",
    bgClass: "bg-warm-cream",
  },
  {
    title: "Punjabi Kulcha Combo",
    gurmukhi: "ਕੁਲਚਾ ਸਵਾਦ",
    description:
      "Crisp, flaky tandoori kulcha served piping hot with spiced chole & mint chutney.",
    badge: "All-Day Hit",
    bgClass: "bg-pure-white",
  },
] as const;

/**
 * Section 7 — Signature Food Showcase.
 * Asymmetric split + 3-card row on Masala Orange & Mango Yellow stage.
 */
export function SignatureShowcaseSection({
  onOpenOrderModal,
}: SignatureShowcaseSectionProps) {
  return (
    <section className="relative border-t-[3px] border-charcoal-ink bg-gradient-to-br from-masala-orange via-[#ff831c] to-mango-yellow py-16 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        {/* Asymmetric Split Spotlight */}
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="space-y-5 lg:col-span-7"
          >
            <PunjabiBadge
              variant="white"
              tilt="left"
              icon={<Flame className="h-4 w-4 text-chatkare-red" />}
            >
              SIGNATURE CHATKARE SPOTLIGHT
            </PunjabiBadge>

            <h2 className="font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-charcoal-ink sm:text-6xl">
              PLATES THAT MAKE YOU SAY{" "}
              <span className="inline-block rounded-2xl border-[3px] border-charcoal-ink bg-pure-white px-3 py-1 text-chatkare-red shadow-[5px_5px_0px_#181412]">
                SWAAD AA GAYA!
              </span>
            </h2>

            <p className="max-w-xl text-base font-bold leading-relaxed text-charcoal-ink sm:text-lg">
              Crafted fresh to order with vibrant chutneys, roasted whole
              spices, and zero compromise on desi punch.
            </p>

            <div className="pt-1">
              <ChatkareButton
                variant="dark"
                size="lg"
                onClick={onOpenOrderModal}
                icon={<ShoppingBag className="h-5 w-5" />}
              >
                Order Signature Plates
              </ChatkareButton>
            </div>
          </motion.div>

          {/* Right Featured Pop Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="pop-card-lg rounded-3xl bg-warm-cream p-6 sm:p-8 lg:col-span-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-gurmukhi text-xl font-extrabold text-chatkare-red">
                ਚੱਖ ਲਓ ਜੀ!
              </span>
              <Sparkles className="h-6 w-6 text-masala-orange" />
            </div>

            <div className="my-5 flex items-center justify-center rounded-2xl border-[3px] border-charcoal-ink bg-mango-yellow/35 p-6">
              <svg viewBox="0 0 180 120" className="h-32 w-full" aria-hidden="true">
                <ellipse cx="90" cy="72" rx="74" ry="34" fill="#FFF8EB" stroke="#181412" strokeWidth="4" />
                <circle cx="62" cy="64" r="18" fill="#E62E2D" stroke="#181412" strokeWidth="3" />
                <circle cx="112" cy="60" r="20" fill="#FF6B00" stroke="#181412" strokeWidth="3" />
                <circle cx="88" cy="78" r="16" fill="#FFB800" stroke="#181412" strokeWidth="3" />
              </svg>
            </div>

            <h3 className="font-display text-2xl font-extrabold uppercase text-charcoal-ink">
              The Grand Chatkara Feast
            </h3>
            <p className="mt-2 text-sm font-semibold text-charcoal-ink/80">
              Shareable street-food platters packed with smoky, tangy, and
              buttery Punjabi favourites.
            </p>
          </motion.div>
        </div>

        {/* 3-Card Row */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {SIGNATURE_ROW.map((card, idx) => (
            <motion.article
              key={card.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`pop-card flex flex-col justify-between rounded-3xl p-6 ${card.bgClass}`}
            >
              <div>
                <span className="inline-block rounded-full border-2 border-charcoal-ink bg-mango-yellow px-3 py-0.5 font-display text-xs font-extrabold uppercase text-charcoal-ink">
                  {card.badge}
                </span>
                <p className="mt-3 font-gurmukhi text-lg font-extrabold text-chatkare-red">
                  {card.gurmukhi}
                </p>
                <h3 className="font-display text-xl font-extrabold uppercase text-charcoal-ink">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm font-medium leading-relaxed text-charcoal-ink/80">
                  {card.description}
                </p>
              </div>

              <div className="mt-5 pt-2">
                <ChatkareButton
                  variant="red"
                  size="sm"
                  onClick={onOpenOrderModal}
                  className="w-full"
                >
                  Order Now
                </ChatkareButton>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
