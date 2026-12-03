"use client";

import { motion } from "motion/react";
import { Flame, ShoppingBag, Sparkles } from "lucide-react";
import { ChatkareButton } from "@/components/ui/ChatkareButton";
import { PunjabiBadge } from "@/components/ui/PunjabiBadge";
import { FoodArtVisual } from "@/components/ui/FoodArtVisual";
import { foodArtManifest, type FoodArtSlug } from "@/lib/foodArtAssets";

export interface SignatureShowcaseSectionProps {
  onOpenOrderModal: () => void;
}

interface SignatureCardConfig {
  readonly slug: FoodArtSlug;
  readonly badge: string;
  readonly bgClass: string;
}

const SIGNATURE_ROW: readonly SignatureCardConfig[] = [
  {
    slug: "paneer-tikka",
    badge: "Smoky Favourite",
    bgClass: "bg-pure-white",
  },
  {
    slug: "chole-bhature",
    badge: "Crowd Puller",
    bgClass: "bg-warm-cream",
  },
  {
    slug: "dal-makhani",
    badge: "Velvet Classic",
    bgClass: "bg-pure-white",
  },
] as const;

/**
 * Section 7 — Signature Food Showcase.
 * Asymmetric split + 3-card row on Masala Orange & Mango Yellow stage
 * using the visual asset manifest with graceful SVG fallback.
 */
export function SignatureShowcaseSection({
  onOpenOrderModal,
}: SignatureShowcaseSectionProps) {
  const featuredAsset = foodArtManifest["amritsari-kulcha"];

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
                {featuredAsset.gurmukhi}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border-2 border-charcoal-ink bg-pure-white px-2.5 py-0.5 font-display text-[10px] font-extrabold uppercase text-charcoal-ink">
                <Sparkles className="h-3 w-3 text-masala-orange" />
                Illustrative Brand Visual
              </span>
            </div>

            <div className="my-5 flex items-center justify-center rounded-2xl border-[3px] border-charcoal-ink bg-mango-yellow/35 p-6">
              <FoodArtVisual
                slug={featuredAsset.slug}
                className="h-32 w-full"
                sizes="(max-width: 768px) 90vw, 360px"
              />
            </div>

            <h3 className="font-display text-2xl font-extrabold uppercase text-charcoal-ink">
              {featuredAsset.title}
            </h3>
            <p className="mt-2 text-sm font-semibold text-charcoal-ink/80">
              {featuredAsset.caption}
            </p>
          </motion.div>
        </div>

        {/* 3-Card Row */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {SIGNATURE_ROW.map((card, idx) => {
            const asset = foodArtManifest[card.slug];
            return (
              <motion.article
                key={asset.slug}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`pop-card flex flex-col justify-between rounded-3xl p-6 ${card.bgClass}`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-block rounded-full border-2 border-charcoal-ink bg-mango-yellow px-3 py-0.5 font-display text-xs font-extrabold uppercase text-charcoal-ink">
                      {card.badge}
                    </span>
                    <span className="font-display text-[10px] font-extrabold uppercase tracking-wider text-charcoal-ink/60">
                      Illustrative Brand Visual
                    </span>
                  </div>

                  <div className="my-4 flex items-center justify-center rounded-2xl border-2 border-charcoal-ink/15 bg-warm-cream/60 p-3">
                    <FoodArtVisual
                      slug={asset.slug}
                      className="h-24 w-full"
                      sizes="(max-width: 768px) 90vw, 280px"
                    />
                  </div>

                  <p className="font-gurmukhi text-lg font-extrabold text-chatkare-red">
                    {asset.gurmukhi}
                  </p>
                  <h3 className="font-display text-xl font-extrabold uppercase text-charcoal-ink">
                    {asset.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-charcoal-ink/80">
                    {asset.caption}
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
