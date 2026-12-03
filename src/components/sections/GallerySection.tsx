"use client";

import { motion } from "motion/react";
import { Palette } from "lucide-react";
import { PunjabiBadge } from "@/components/ui/PunjabiBadge";
import { AiMediaSlot } from "@/components/ui/AiMediaSlot";
import { aiMediaSlots, type AiMediaSlotId } from "@/lib/aiMediaSlots";

interface GalleryBentoItem {
  readonly slotId: AiMediaSlotId;
  readonly spanClass: string;
  readonly mediaHeightClass: string;
  readonly scrollSpeed: string;
  readonly scrollRotate: string;
}

const GALLERY_ITEMS: readonly GalleryBentoItem[] = [
  {
    slotId: "golgappe-ai",
    spanClass: "md:col-span-2 md:row-span-2",
    mediaHeightClass: "h-64 sm:h-80 w-full",
    scrollSpeed: "-18",
    scrollRotate: "-1",
  },
  {
    slotId: "chatkara-reel-1",
    spanClass: "md:col-span-1",
    mediaHeightClass: "h-44 w-full",
    scrollSpeed: "-12",
    scrollRotate: "1.5",
  },
  {
    slotId: "paneer-tikka-ai",
    spanClass: "md:col-span-1",
    mediaHeightClass: "h-44 w-full",
    scrollSpeed: "-20",
    scrollRotate: "-1.5",
  },
  {
    slotId: "samosa-chaat-ai",
    spanClass: "md:col-span-1",
    mediaHeightClass: "h-44 w-full",
    scrollSpeed: "-14",
    scrollRotate: "1",
  },
  {
    slotId: "chatkara-reel-2",
    spanClass: "md:col-span-1",
    mediaHeightClass: "h-44 w-full",
    scrollSpeed: "-22",
    scrollRotate: "-1",
  },
  {
    slotId: "dal-makhani-ai",
    spanClass: "md:col-span-1",
    mediaHeightClass: "h-44 w-full",
    scrollSpeed: "-16",
    scrollRotate: "1",
  },
  {
    slotId: "kulcha-ai",
    spanClass: "md:col-span-1",
    mediaHeightClass: "h-44 w-full",
    scrollSpeed: "-18",
    scrollRotate: "-1.5",
  },
  {
    slotId: "mango-lassi-ai",
    spanClass: "md:col-span-1",
    mediaHeightClass: "h-44 w-full",
    scrollSpeed: "-14",
    scrollRotate: "1.5",
  },
  {
    slotId: "chole-ai",
    spanClass: "md:col-span-1",
    mediaHeightClass: "h-44 w-full",
    scrollSpeed: "-20",
    scrollRotate: "-1",
  },
] as const;

/**
 * Section 11 — Bento Gallery showcasing food photography & kitchen clips from `public/media/`.
 */
export function GallerySection() {
  return (
    <section className="relative border-t border-charcoal-ink/10 bg-pure-white py-16 sm:py-24 halftone-bg">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <PunjabiBadge
              variant="yellow"
              tilt="left"
              icon={<Palette className="h-4 w-4" />}
            >
              CHATKARE FLAVOUR GALLERY
            </PunjabiBadge>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-none tracking-tight text-charcoal-ink sm:text-5xl">
              Colourful{" "}
              <span className="font-editorial italic text-chatkare-red">
                Desi Vibes
              </span>
            </h2>
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-charcoal-ink/15 bg-warm-cream px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-charcoal-ink/80 shadow-sm">
            Desi Chatkare Feed • Full Swaad
          </span>
        </div>

        {/* Bento Grid */}
        <div className="mt-10 grid gap-5 md:grid-cols-4">
          {GALLERY_ITEMS.map((item, index) => {
            const slot = aiMediaSlots[item.slotId];
            return (
              <motion.article
                key={slot.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                data-scroll-object
                data-scroll-speed={item.scrollSpeed}
                data-scroll-rotate={item.scrollRotate}
                className={`pop-card flex flex-col justify-between rounded-[2rem] bg-warm-cream p-5 ${item.spanClass}`}
              >
                <AiMediaSlot
                  slotId={slot.id}
                  className={item.mediaHeightClass}
                />

                <div className="mt-4">
                  <p className="font-gurmukhi text-lg font-extrabold text-chatkare-red">
                    {slot.gurmukhi}
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold leading-tight text-charcoal-ink">
                    {slot.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-charcoal-ink/80">
                    {slot.subtitle}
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
