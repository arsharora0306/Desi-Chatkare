"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ExternalLink } from "lucide-react";
import { brandData } from "@/lib/brandData";
import { PunjabiBadge } from "@/components/ui/PunjabiBadge";

type MenuCategory =
  | "All"
  | "Chaat & Street"
  | "Kulcha & Tandoor"
  | "Desi Classics"
  | "Drinks & Sweet";

interface MenuItem {
  readonly id: string;
  readonly name: string;
  readonly gurmukhi: string;
  readonly category: Exclude<MenuCategory, "All">;
  readonly notes: string;
  readonly tag: string;
  readonly accentBg: string;
  readonly svgType: "chaat" | "kulcha" | "tandoor" | "classic" | "drink";
}

const CATEGORIES: readonly MenuCategory[] = [
  "All",
  "Chaat & Street",
  "Kulcha & Tandoor",
  "Desi Classics",
  "Drinks & Sweet",
] as const;

const MENU_ITEMS: readonly MenuItem[] = [
  {
    id: "gol-gappe",
    name: "Chatkare Gol Gappe",
    gurmukhi: "ਗੋਲ ਗੱਪੇ",
    category: "Chaat & Street",
    notes: "Crispy hollow puris with zesty mint-tamarind teekha pani & spiced potato filling.",
    tag: "Street Legend",
    accentBg: "bg-mango-yellow/25",
    svgType: "chaat",
  },
  {
    id: "dahi-bhalla",
    name: "Dilli-Style Dahi Bhalla",
    gurmukhi: "ਦਹੀਂ ਭੱਲਾ",
    category: "Chaat & Street",
    notes: "Pillow-soft lentil dumplings soaked in creamy curd, sweet saunth & roasted cumin.",
    tag: "Tangy & Cool",
    accentBg: "bg-masala-orange/20",
    svgType: "chaat",
  },
  {
    id: "amritsari-kulcha",
    name: "Amritsari Stuffed Kulcha",
    gurmukhi: "ਅੰਮ੍ਰਿਤਸਰੀ ਕੁਲਚਾ",
    category: "Kulcha & Tandoor",
    notes: "Flaky tandoor-baked flatbread stuffed with spiced potato-onion & brushed with makkhan.",
    tag: "Tandoor Star",
    accentBg: "bg-chatkare-red/15",
    svgType: "kulcha",
  },
  {
    id: "paneer-tikka",
    name: "Smoky Paneer Tikka",
    gurmukhi: "ਪਨੀਰ ਟਿੱਕਾ",
    category: "Kulcha & Tandoor",
    notes: "Char-kissed cottage cheese cubes marinated in hung curd, ajwain & fiery red masala.",
    tag: "Charcoal Kiss",
    accentBg: "bg-mango-yellow/25",
    svgType: "tandoor",
  },
  {
    id: "chole-bhature",
    name: "Punjabi Chole Bhature",
    gurmukhi: "ਛੋਲੇ ਭਟੂਰੇ",
    category: "Desi Classics",
    notes: "Golden puffed bhature paired with rich, dark-spiced pindi chole & pickled onions.",
    tag: "Full Swaad",
    accentBg: "bg-masala-orange/20",
    svgType: "classic",
  },
  {
    id: "dal-makhani",
    name: "Makkhan Dal Tadka",
    gurmukhi: "ਦਾਲ ਮੱਖਣੀ",
    category: "Desi Classics",
    notes: "Slow-simmered black lentils finished with a generous swirl of butter & aromatic spices.",
    tag: "Velvet Rich",
    accentBg: "bg-chatkare-red/15",
    svgType: "classic",
  },
  {
    id: "patiala-lassi",
    name: "Patiala Sweet Lassi",
    gurmukhi: "ਪਟਿਆਲਾ ਲੱਸੀ",
    category: "Drinks & Sweet",
    notes: "Thick, hand-churned chilled curd topped with malai & a hint of green cardamom.",
    tag: "Thanda & Meetha",
    accentBg: "bg-mango-yellow/25",
    svgType: "drink",
  },
  {
    id: "masala-shikanji",
    name: "Desi Masala Shikanji",
    gurmukhi: "ਮਸਾਲਾ ਸ਼ਿਕੰਜੀ",
    category: "Drinks & Sweet",
    notes: "Sparkling fresh lime cooler spiced with black salt, roasted jeera & mint leaves.",
    tag: "Zingy Refresh",
    accentBg: "bg-warm-cream",
    svgType: "drink",
  },
] as const;

function DishIllustration({ type }: { type: MenuItem["svgType"] }) {
  switch (type) {
    case "kulcha":
      return (
        <svg viewBox="0 0 80 80" className="h-16 w-16" aria-hidden="true">
          <ellipse cx="40" cy="42" rx="30" ry="22" fill="#FFB800" stroke="#181412" strokeWidth="3" />
          <ellipse cx="40" cy="40" rx="22" ry="14" fill="#FFF8EB" stroke="#181412" strokeWidth="2.5" strokeDasharray="5 4" />
          <circle cx="32" cy="36" r="3" fill="#E62E2D" />
          <circle cx="46" cy="44" r="3" fill="#FF6B00" />
          <circle cx="44" cy="34" r="2.5" fill="#181412" />
        </svg>
      );
    case "tandoor":
      return (
        <svg viewBox="0 0 80 80" className="h-16 w-16" aria-hidden="true">
          <line x1="16" y1="62" x2="64" y2="18" stroke="#181412" strokeWidth="4" strokeLinecap="round" />
          <rect x="24" y="40" width="14" height="14" rx="3" transform="rotate(-42 31 47)" fill="#E62E2D" stroke="#181412" strokeWidth="2.5" />
          <rect x="40" y="25" width="14" height="14" rx="3" transform="rotate(-42 47 32)" fill="#FFB800" stroke="#181412" strokeWidth="2.5" />
        </svg>
      );
    case "classic":
      return (
        <svg viewBox="0 0 80 80" className="h-16 w-16" aria-hidden="true">
          <path d="M14 42 C14 62 66 62 66 42 Z" fill="#E62E2D" stroke="#181412" strokeWidth="3" />
          <ellipse cx="40" cy="42" rx="26" ry="8" fill="#FF6B00" stroke="#181412" strokeWidth="3" />
          <rect x="33" y="36" width="14" height="8" rx="2" fill="#FFB800" stroke="#181412" strokeWidth="2" />
        </svg>
      );
    case "drink":
      return (
        <svg viewBox="0 0 80 80" className="h-16 w-16" aria-hidden="true">
          <path d="M26 22 L54 22 L48 64 L32 64 Z" fill="#FFF8EB" stroke="#181412" strokeWidth="3" strokeLinejoin="round" />
          <ellipse cx="40" cy="22" rx="14" ry="5" fill="#FFB800" stroke="#181412" strokeWidth="2.5" />
          <path d="M46 20 L56 8" stroke="#E62E2D" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 80 80" className="h-16 w-16" aria-hidden="true">
          <circle cx="28" cy="46" r="14" fill="#FFB800" stroke="#181412" strokeWidth="3" />
          <circle cx="52" cy="46" r="14" fill="#FF6B00" stroke="#181412" strokeWidth="3" />
          <circle cx="40" cy="28" r="14" fill="#E62E2D" stroke="#181412" strokeWidth="3" />
          <circle cx="40" cy="28" r="5" fill="#FFF8EB" stroke="#181412" strokeWidth="2" />
        </svg>
      );
  }
}

/**
 * Section 6 — Scene 4: Discover the Chatkare Menu.
 * Interactive category filter with pop-art dish cards and direct Zomato/Swiggy links.
 */
export function InteractiveMenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("All");

  const filteredItems =
    activeCategory === "All"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="menu"
      className="scroll-mt-28 relative border-t-[3px] border-charcoal-ink bg-warm-cream py-16 sm:py-24 halftone-bg"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <PunjabiBadge variant="red" tilt="left">
              ਸਵਾਦ ਦੀ ਦੁਨੀਆ • CURATED CRAVINGS
            </PunjabiBadge>
            <h2 className="mt-4 font-display text-3xl font-extrabold uppercase leading-none tracking-tight text-charcoal-ink sm:text-5xl">
              DISCOVER THE CHATKARE MENU
            </h2>
          </div>
          <p className="max-w-md text-sm font-semibold text-charcoal-ink/80 sm:text-base">
            Filter by craving and tap straight into Zomato or Swiggy to order
            your favourites fresh.
          </p>
        </div>

        {/* Category Filter Buttons */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="mt-8 flex flex-wrap gap-2.5 sm:gap-3"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={[
                  "rounded-full border-[3px] border-charcoal-ink px-4 py-2 font-display text-xs sm:text-sm font-extrabold uppercase tracking-wide transition-all cursor-pointer",
                  "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mango-yellow",
                  isActive
                    ? "bg-mango-yellow text-charcoal-ink shadow-[4px_4px_0px_#181412] -translate-y-0.5"
                    : "bg-pure-white text-charcoal-ink shadow-[2px_2px_0px_#181412] hover:bg-warm-cream",
                ].join(" ")}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Animated Menu Grid */}
        <motion.div
          layout
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ type: "spring", stiffness: 340, damping: 26 }}
                className="pop-card flex flex-col justify-between rounded-3xl bg-pure-white p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className={`flex h-20 w-20 items-center justify-center rounded-2xl border-[2.5px] border-charcoal-ink ${item.accentBg}`}
                    >
                      <DishIllustration type={item.svgType} />
                    </div>
                    <span className="rounded-full border-2 border-charcoal-ink bg-mango-yellow px-2.5 py-0.5 font-display text-[11px] font-extrabold uppercase text-charcoal-ink">
                      {item.tag}
                    </span>
                  </div>

                  <p className="mt-4 font-gurmukhi text-base font-extrabold text-chatkare-red">
                    {item.gurmukhi}
                  </p>
                  <h3 className="font-display text-xl font-extrabold uppercase leading-tight text-charcoal-ink">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-charcoal-ink/80">
                    {item.notes}
                  </p>
                </div>

                {/* Direct Zomato / Swiggy Links (No Prices) */}
                <div className="mt-5 flex items-center gap-2 border-t-2 border-charcoal-ink/10 pt-4">
                  <a
                    href={brandData.links.zomato}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1 rounded-full border-2 border-charcoal-ink bg-chatkare-red px-3 py-1.5 font-display text-xs font-extrabold uppercase text-pure-white transition-transform hover:-translate-y-0.5"
                  >
                    Zomato <ExternalLink className="h-3 w-3" />
                  </a>
                  <a
                    href={brandData.links.swiggy}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1 rounded-full border-2 border-charcoal-ink bg-masala-orange px-3 py-1.5 font-display text-xs font-extrabold uppercase text-pure-white transition-transform hover:-translate-y-0.5"
                  >
                    Swiggy <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
