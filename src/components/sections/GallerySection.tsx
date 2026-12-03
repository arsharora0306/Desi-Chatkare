"use client";

import { motion } from "motion/react";
import { Palette } from "lucide-react";
import { PunjabiBadge } from "@/components/ui/PunjabiBadge";

interface GalleryCard {
  readonly id: string;
  readonly title: string;
  readonly gurmukhi: string;
  readonly subtitle: string;
  readonly spanClass: string;
  readonly bgClass: string;
  readonly artwork: "golgappa" | "kulcha" | "chole" | "spices" | "lassi";
}

const GALLERY_CARDS: readonly GalleryCard[] = [
  {
    id: "golgappa-splash",
    title: "Golgappa Splash",
    gurmukhi: "ਗੋਲ ਗੱਪੇ",
    subtitle: "Crisp puris & tangy mint-tamarind zing",
    spanClass: "md:col-span-2 md:row-span-2",
    bgClass: "bg-mango-yellow/35",
    artwork: "golgappa",
  },
  {
    id: "amritsari-kulcha",
    title: "Amritsari Kulcha & Butter",
    gurmukhi: "ਅੰਮ੍ਰਿਤਸਰੀ ਕੁਲਚਾ",
    subtitle: "Flaky tandoor crunch with generous makkhan",
    spanClass: "md:col-span-1",
    bgClass: "bg-chatkare-red/15",
    artwork: "kulcha",
  },
  {
    id: "masala-spices",
    title: "Masala Spices",
    gurmukhi: "ਦੇਸੀ ਮਸਾਲੇ",
    subtitle: "Roasted cumin, chilli & chatkara blends",
    spanClass: "md:col-span-1",
    bgClass: "bg-masala-orange/20",
    artwork: "spices",
  },
  {
    id: "chole-bhature",
    title: "Chole Bhature Feast",
    gurmukhi: "ਛੋਲੇ ਭਟੂਰੇ",
    subtitle: "Golden puffed bhature & rich pindi chole",
    spanClass: "md:col-span-1",
    bgClass: "bg-warm-cream",
    artwork: "chole",
  },
  {
    id: "mango-lassi",
    title: "Mango & Lassi Vibe",
    gurmukhi: "ਠੰਡੀ ਲੱਸੀ",
    subtitle: "Chilled creamy swirls to cool the heat",
    spanClass: "md:col-span-1",
    bgClass: "bg-mango-yellow/25",
    artwork: "lassi",
  },
] as const;

function GalleryArtwork({ type }: { type: GalleryCard["artwork"] }) {
  switch (type) {
    case "golgappa":
      return (
        <svg viewBox="0 0 220 180" className="h-44 w-full sm:h-56" aria-hidden="true">
          <circle cx="110" cy="90" r="76" fill="#FFB800" stroke="#181412" strokeWidth="4" />
          <path d="M40 120 Q110 158 180 120" fill="none" stroke="#E62E2D" strokeWidth="6" strokeLinecap="round" />
          <circle cx="78" cy="98" r="28" fill="#FF6B00" stroke="#181412" strokeWidth="4" />
          <circle cx="142" cy="98" r="28" fill="#FF6B00" stroke="#181412" strokeWidth="4" />
          <circle cx="110" cy="64" r="30" fill="#E62E2D" stroke="#181412" strokeWidth="4" />
          <circle cx="110" cy="64" r="10" fill="#FFF8EB" stroke="#181412" strokeWidth="3" />
          <circle cx="52" cy="48" r="6" fill="#FFF8EB" stroke="#181412" strokeWidth="2.5" />
          <circle cx="168" cy="52" r="7" fill="#FFF8EB" stroke="#181412" strokeWidth="2.5" />
        </svg>
      );
    case "kulcha":
      return (
        <svg viewBox="0 0 140 110" className="h-28 w-full" aria-hidden="true">
          <ellipse cx="70" cy="60" rx="52" ry="34" fill="#FFB800" stroke="#181412" strokeWidth="3.5" />
          <ellipse cx="70" cy="57" rx="38" ry="22" fill="#FFF8EB" stroke="#181412" strokeWidth="2.5" strokeDasharray="6 4" />
          <rect x="56" y="47" width="28" height="18" rx="4" fill="#FF6B00" stroke="#181412" strokeWidth="2.5" />
        </svg>
      );
    case "spices":
      return (
        <svg viewBox="0 0 140 110" className="h-28 w-full" aria-hidden="true">
          <circle cx="46" cy="58" r="24" fill="#E62E2D" stroke="#181412" strokeWidth="3.5" />
          <circle cx="94" cy="58" r="24" fill="#FFB800" stroke="#181412" strokeWidth="3.5" />
          <circle cx="70" cy="36" r="18" fill="#FF6B00" stroke="#181412" strokeWidth="3.5" />
        </svg>
      );
    case "chole":
      return (
        <svg viewBox="0 0 140 110" className="h-28 w-full" aria-hidden="true">
          <ellipse cx="52" cy="56" rx="34" ry="24" fill="#FFB800" stroke="#181412" strokeWidth="3.5" />
          <path d="M68 58 C68 84 122 84 122 58 Z" fill="#E62E2D" stroke="#181412" strokeWidth="3.5" />
          <ellipse cx="95" cy="58" rx="27" ry="9" fill="#181412" />
        </svg>
      );
    case "lassi":
      return (
        <svg viewBox="0 0 140 110" className="h-28 w-full" aria-hidden="true">
          <path d="M48 26 L92 26 L84 92 L56 92 Z" fill="#FFF8EB" stroke="#181412" strokeWidth="3.5" strokeLinejoin="round" />
          <ellipse cx="70" cy="26" rx="22" ry="7" fill="#FFB800" stroke="#181412" strokeWidth="3" />
          <path d="M80 24 L98 8" stroke="#E62E2D" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
  }
}

/**
 * Section 11 — Pop-Art Bento Gallery Using Generated Brand Visuals.
 * Clearly labeled as illustrative brand artwork (not real restaurant photography).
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
            Illustrative Brand Artwork • Not Restaurant Photography
          </span>
        </div>

        {/* Bento Grid */}
        <div className="mt-10 grid gap-5 md:grid-cols-4">
          {GALLERY_CARDS.map((card, index) => (
            <motion.article
              key={card.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className={`pop-card flex flex-col justify-between rounded-3xl p-6 ${card.bgClass} ${card.spanClass}`}
            >
              <div className="flex items-center justify-center py-2">
                <GalleryArtwork type={card.artwork} />
              </div>

              <div className="mt-4">
                <p className="font-gurmukhi text-lg font-extrabold text-chatkare-red">
                  {card.gurmukhi}
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-extrabold uppercase leading-tight text-charcoal-ink">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-sm font-semibold text-charcoal-ink/80">
                  {card.subtitle}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
