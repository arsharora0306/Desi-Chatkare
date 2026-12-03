"use client";

import { motion } from "motion/react";
import { Palette } from "lucide-react";
import { PunjabiBadge } from "@/components/ui/PunjabiBadge";
import { FoodArtVisual } from "@/components/ui/FoodArtVisual";
import { foodArtManifest, type FoodArtSlug } from "@/lib/foodArtAssets";

interface GalleryCardConfig {
  readonly slug: FoodArtSlug;
  readonly spanClass: string;
  readonly bgClass: string;
  readonly visualClass: string;
}

const GALLERY_CARDS: readonly GalleryCardConfig[] = [
  {
    slug: "golgappe",
    spanClass: "md:col-span-2 md:row-span-2",
    bgClass: "bg-mango-yellow/35",
    visualClass: "h-48 w-full sm:h-60",
  },
  {
    slug: "amritsari-kulcha",
    spanClass: "md:col-span-1",
    bgClass: "bg-chatkare-red/15",
    visualClass: "h-28 w-full",
  },
  {
    slug: "paneer-tikka",
    spanClass: "md:col-span-1",
    bgClass: "bg-masala-orange/20",
    visualClass: "h-28 w-full",
  },
  {
    slug: "chole-bhature",
    spanClass: "md:col-span-1",
    bgClass: "bg-warm-cream",
    visualClass: "h-28 w-full",
  },
  {
    slug: "mango-lassi",
    spanClass: "md:col-span-1",
    bgClass: "bg-mango-yellow/25",
    visualClass: "h-28 w-full",
  },
] as const;

/**
 * Section 11 — Pop-Art Bento Gallery Using Visual Asset Manifest.
 * Clearly labeled as illustrative brand visuals (not real restaurant photography).
 */
export function GallerySection() {
  return (
    <section className="relative border-t-[3px] border-charcoal-ink bg-pure-white py-16 sm:py-24 halftone-bg">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <PunjabiBadge
              variant="yellow"
              tilt="left"
              icon={<Palette className="h-4 w-4" />}
            >
              POP-ART FLAVOUR GALLERY
            </PunjabiBadge>
            <h2 className="mt-4 font-display text-3xl font-extrabold uppercase leading-none tracking-tight text-charcoal-ink sm:text-5xl">
              COLOURFUL DESI VIBES
            </h2>
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border-[2.5px] border-charcoal-ink bg-warm-cream px-4 py-1.5 text-xs font-extrabold uppercase tracking-wide text-charcoal-ink shadow-[3px_3px_0px_#181412]">
            Illustrative Brand Visuals • Not Restaurant Photography
          </span>
        </div>

        {/* Bento Grid */}
        <div className="mt-10 grid gap-5 md:grid-cols-4">
          {GALLERY_CARDS.map((card, index) => {
            const asset = foodArtManifest[card.slug];
            return (
              <motion.article
                key={asset.slug}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className={`pop-card flex flex-col justify-between rounded-3xl p-6 ${card.bgClass} ${card.spanClass}`}
              >
                <div className="flex items-center justify-between gap-2 pb-2">
                  <span className="rounded-full border-2 border-charcoal-ink bg-pure-white px-2.5 py-0.5 font-display text-[10px] font-extrabold uppercase tracking-wider text-charcoal-ink">
                    Illustrative Brand Visual
                  </span>
                </div>

                <div className="flex items-center justify-center py-2">
                  <FoodArtVisual
                    slug={asset.slug}
                    className={card.visualClass}
                    sizes="(max-width: 768px) 100vw, 400px"
                  />
                </div>

                <div className="mt-4">
                  <p className="font-gurmukhi text-lg font-extrabold text-chatkare-red">
                    {asset.gurmukhi}
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold uppercase leading-tight text-charcoal-ink">
                    {asset.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold text-charcoal-ink/80">
                    {asset.caption}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
