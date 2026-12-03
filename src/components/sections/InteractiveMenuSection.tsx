"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ExternalLink, Flame, ShoppingBag, X } from "lucide-react";
import { brandData } from "@/lib/brandData";
import { PunjabiBadge } from "@/components/ui/PunjabiBadge";
import { ChatkareButton } from "@/components/ui/ChatkareButton";
import { AiMediaSlot } from "@/components/ui/AiMediaSlot";
import { PureVegBadge } from "@/components/ui/PureVegBadge";
import { useOrderBag } from "@/components/ui/OrderBagContext";
import type { AiMediaSlotId } from "@/lib/aiMediaSlots";

type MenuCategory =
  | "All"
  | "Chaat & Street"
  | "Kulcha & Tandoor"
  | "Desi Classics"
  | "Drinks & Sweet";

interface MenuItem {
  readonly id: string;
  readonly slotId: AiMediaSlotId;
  readonly name: string;
  readonly gurmukhi: string;
  readonly category: Exclude<MenuCategory, "All">;
  readonly spiceLevel: number;
  readonly ingredients: readonly string[];
  readonly notes: string;
  readonly tag: string;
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
    slotId: "golgappe-ai",
    name: "Chatkare Gol Gappe",
    gurmukhi: "ਗੋਲ ਗੱਪੇ",
    category: "Chaat & Street",
    spiceLevel: 4,
    ingredients: ["Crispy Puris", "Mint Pudina Pani", "Tamarind Saunth", "Spiced Aloo"],
    notes: "Crispy hollow puris with zesty mint-tamarind teekha pani & spiced potato filling.",
    tag: "Street Legend",
  },
  {
    id: "samosa-chaat",
    slotId: "samosa-chaat-ai",
    name: "Chatpata Samosa Chaat",
    gurmukhi: "ਸਮੋਸਾ ਚਾਟ",
    category: "Chaat & Street",
    spiceLevel: 3,
    ingredients: ["Crushed Samosa", "Whipped Dahi", "Meethi Saunth", "Nylon Sev"],
    notes: "Golden crushed samosa layered with cool curd, sweet saunth, mint & crispy sev.",
    tag: "Tangy & Crisp",
  },
  {
    id: "amritsari-kulcha",
    slotId: "kulcha-ai",
    name: "Amritsari Stuffed Kulcha",
    gurmukhi: "ਅੰਮ੍ਰਿਤਸਰੀ ਕੁਲਚਾ",
    category: "Kulcha & Tandoor",
    spiceLevel: 3,
    ingredients: ["Tandoori Dough", "Spiced Aloo-Pyaz", "White Makkhan", "Pindi Chole"],
    notes: "Flaky tandoor-baked flatbread stuffed with spiced potato-onion & brushed with makkhan.",
    tag: "Tandoor Star",
  },
  {
    id: "paneer-tikka",
    slotId: "paneer-tikka-ai",
    name: "Smoky Paneer Tikka",
    gurmukhi: "ਪਨੀਰ ਟਿੱਕਾ",
    category: "Kulcha & Tandoor",
    spiceLevel: 4,
    ingredients: ["Malai Paneer", "Hung Curd", "Ajwain & Kasuri Methi", "Mint Chutney"],
    notes: "Char-kissed cottage cheese cubes marinated in hung curd, ajwain & fiery red masala.",
    tag: "Charcoal Kiss",
  },
  {
    id: "chole-bhature",
    slotId: "chole-ai",
    name: "Punjabi Chole Bhature",
    gurmukhi: "ਛੋਲੇ ਭਟੂਰੇ",
    category: "Desi Classics",
    spiceLevel: 4,
    ingredients: ["Puffed Bhature", "Dark Pindi Chole", "Pickled Onions", "Green Chilli"],
    notes: "Golden puffed bhature paired with rich, dark-spiced pindi chole & pickled onions.",
    tag: "Full Swaad",
  },
  {
    id: "dal-makhani",
    slotId: "dal-makhani-ai",
    name: "Dal Makhani",
    gurmukhi: "ਦਾਲ ਮੱਖਣੀ",
    category: "Desi Classics",
    spiceLevel: 2,
    ingredients: ["Whole Black Urad", "Slow-Simmered Tomato", "Desi Makkhan", "Fresh Cream"],
    notes: "Slow-simmered black lentils finished with a generous swirl of butter & aromatic spices.",
    tag: "Velvet Rich",
  },
  {
    id: "patiala-lassi",
    slotId: "mango-lassi-ai",
    name: "Patiala Mango Lassi",
    gurmukhi: "ਪਟਿਆਲਾ ਲੱਸੀ",
    category: "Drinks & Sweet",
    spiceLevel: 1,
    ingredients: ["Hand-Churned Curd", "Ripe Mango", "Green Cardamom", "Malai"],
    notes: "Thick, hand-churned chilled curd blended with ripe mango & a hint of green cardamom.",
    tag: "Thanda & Meetha",
  },
  {
    id: "tandoor-feast",
    slotId: "chatkara-reel-3",
    name: "Grand Chatkara Platter",
    gurmukhi: "ਸਪੈਸ਼ਲ ਥਾਲੀ",
    category: "Desi Classics",
    spiceLevel: 4,
    ingredients: ["Tandoori Skewers", "Chaat Crunch", "Mint & Tamarind", "Masala Twist"],
    notes: "Hot off the tandoor with smoky skewers, chutneys, and full Punjabi celebration energy.",
    tag: "Feast Mode",
  },
] as const;

const WEIGHTED_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Section 6 — Editorial Dhaba Menu Board + Slide-Up Order Drawer.
 */
export function InteractiveMenuSection() {
  const { addItem } = useOrderBag();
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("All");
  const [hoveredItem, setHoveredItem] = useState<MenuItem>(MENU_ITEMS[0]);
  const [drawerItem, setDrawerItem] = useState<MenuItem | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const filteredItems =
    activeCategory === "All"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (filteredItems.length > 0 && !filteredItems.some((i) => i.id === hoveredItem.id)) {
      setHoveredItem(filteredItems[0]);
    }
  }, [activeCategory, filteredItems, hoveredItem.id]);

  useEffect(() => {
    if (!drawerItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerItem(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerItem]);

  const drawerWhatsappHref = drawerItem
    ? `https://wa.me/917009281249?text=${encodeURIComponent(
        `Oye Hoye! I would like to order ${drawerItem.name} from Desi Chatkare.`,
      )}`
    : brandData.links.whatsapp;

  return (
    <section
      id="menu"
      className="scroll-mt-28 relative bg-warm-cream py-16 sm:py-24 halftone-bg"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <PunjabiBadge variant="red" tilt="left">
              ਸਵਾਦ ਦੀ ਦੁਨੀਆ • DHABA MENU BOARD
            </PunjabiBadge>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-none tracking-tight text-charcoal-ink sm:text-5xl">
              Discover the{" "}
              <span className="font-editorial italic text-chatkare-red">
                Chatkare Menu
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm font-semibold text-charcoal-ink/80 sm:text-base">
            Tap any dish to open its spice &amp; ingredient card and order
            directly on Zomato, Swiggy, or WhatsApp.
          </p>
        </div>

        {/* Spring-Animated Category Tabs (Horizontal Scroll on Narrow Screens) */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="mt-8 flex flex-nowrap items-center gap-2.5 overflow-x-auto no-scrollbar pb-1 sm:gap-3"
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
                  "shrink-0 whitespace-nowrap rounded-full border-[1.5px] border-charcoal-ink px-4 py-2 font-display text-xs sm:text-sm font-bold tracking-tight transition-all cursor-pointer",
                  "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mango-yellow/60",
                  isActive
                    ? "bg-mango-yellow text-[#1C1917] shadow-[3px_3px_0px_var(--card-shadow)] -translate-x-[1px] -translate-y-[1px]"
                    : "bg-pure-white text-charcoal-ink hover:bg-mango-yellow/30",
                ].join(" ")}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Editorial Menu Board + Live Hover Photography Preview */}
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          {/* Left: Dhaba Menu Rows */}
          <div className="pop-card-lg bg-pure-white p-4 sm:p-6 lg:col-span-7">
            <div className="divide-y divide-dotted divide-charcoal-ink/25">
              <AnimatePresence mode="popLayout">
                {filteredItems.map((item) => {
                  const isHighlighted = hoveredItem.id === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      layout
                      type="button"
                      data-cursor="dish"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.28, ease: WEIGHTED_EASE }}
                      onMouseEnter={() => setHoveredItem(item)}
                      onFocus={() => setHoveredItem(item)}
                      onClick={() => setDrawerItem(item)}
                      className={`group flex w-full items-center justify-between gap-4 rounded-xl px-3 py-4 text-left transition-colors cursor-pointer ${
                        isHighlighted
                          ? "bg-warm-cream/85"
                          : "hover:bg-warm-cream/60"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <PureVegBadge />
                          <h3 className="font-display text-lg sm:text-xl font-extrabold text-charcoal-ink group-hover:text-chatkare-red transition-colors">
                            {item.name}
                          </h3>
                          <span className="font-gurmukhi text-sm font-bold text-chatkare-red">
                            {item.gurmukhi}
                          </span>
                        </div>
                        <p className="mt-1 line-clamp-1 leading-relaxed text-xs sm:text-sm font-medium text-charcoal-ink/75">
                          {item.notes}
                        </p>
                      </div>

                      {/* Dotted Flavour & Spice Divider + Chili Indicators */}
                      <div className="flex shrink-0 items-center gap-3">
                        <div
                          className="hidden sm:flex items-center gap-0.5"
                          aria-label={`Spice level ${item.spiceLevel} out of 5`}
                        >
                          {Array.from({ length: 5 }).map((_, idx) => (
                            <Flame
                              key={idx}
                              className={`h-3.5 w-3.5 ${
                                idx < item.spiceLevel
                                  ? "fill-chatkare-red text-chatkare-red"
                                  : "text-charcoal-ink/20"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-charcoal-ink/20 bg-mango-yellow/80 text-[#1C1917] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </motion.button>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Live Dish Photography Preview */}
          <div className="pop-card-lg sticky top-24 bg-pure-white p-5 sm:p-6 lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={hoveredItem.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: WEIGHTED_EASE }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-charcoal-ink/70">
                    {hoveredItem.category}
                  </span>
                  <span className="rounded-full bg-mango-yellow px-3 py-0.5 font-mono text-[11px] font-bold text-[#1C1917]">
                    {hoveredItem.tag}
                  </span>
                </div>

                <AiMediaSlot
                  slotId={hoveredItem.slotId}
                  className="h-60 sm:h-64 w-full"
                />

                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <PureVegBadge />
                      <h3 className="font-display text-2xl font-extrabold text-charcoal-ink">
                        {hoveredItem.name}
                      </h3>
                    </div>
                    <span className="font-gurmukhi text-lg font-bold text-chatkare-red">
                      {hoveredItem.gurmukhi}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-charcoal-ink/80">
                    {hoveredItem.notes}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <ChatkareButton
                    variant="red"
                    size="md"
                    onClick={() =>
                      addItem({
                        id: hoveredItem.id,
                        name: hoveredItem.name,
                        gurmukhi: hoveredItem.gurmukhi,
                      })
                    }
                    icon={<ShoppingBag className="h-4 w-4" />}
                  >
                    Add to Bag
                  </ChatkareButton>
                  <ChatkareButton
                    variant="cream"
                    size="md"
                    onClick={() => setDrawerItem(hoveredItem)}
                  >
                    Details
                  </ChatkareButton>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Slide-Up Order Drawer */}
      <AnimatePresence>
        {drawerItem && (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="menu-drawer-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerItem(null)}
              className="fixed inset-0 bg-[#1C1917]/70 backdrop-blur-[2px]"
              aria-hidden="true"
            />

            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              transition={{ duration: 0.38, ease: WEIGHTED_EASE }}
              className="relative z-10 w-full max-w-lg rounded-t-[24px] sm:rounded-[24px] border border-charcoal-ink/15 bg-warm-cream p-6 sm:p-8 shadow-2xl"
            >
              <button
                ref={closeRef}
                type="button"
                onClick={() => setDrawerItem(null)}
                aria-label="Close dish order drawer"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-charcoal-ink bg-pure-white text-charcoal-ink shadow-[2px_2px_0px_var(--card-shadow)] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="mb-4">
                <AiMediaSlot
                  slotId={drawerItem.slotId}
                  className="h-48 w-full"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-gurmukhi text-xl font-extrabold text-chatkare-red">
                  {drawerItem.gurmukhi}
                </span>
                <div
                  className="flex items-center gap-1"
                  aria-label={`Spice level ${drawerItem.spiceLevel} out of 5`}
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Flame
                      key={idx}
                      className={`h-4 w-4 ${
                        idx < drawerItem.spiceLevel
                          ? "fill-chatkare-red text-chatkare-red"
                          : "text-charcoal-ink/20"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 mt-1">
                <PureVegBadge />
                <h3
                  id="menu-drawer-title"
                  className="font-display text-2xl sm:text-3xl font-extrabold text-charcoal-ink"
                >
                  {drawerItem.name}
                </h3>
              </div>

              <p className="mt-2 text-sm font-medium text-charcoal-ink/80">
                {drawerItem.notes}
              </p>

              {/* Key Ingredients */}
              <div className="mt-4 flex flex-wrap gap-2">
                {drawerItem.ingredients.map((ing) => (
                  <span
                    key={ing}
                    className="rounded-full bg-pure-white px-3 py-1 font-mono text-xs font-semibold text-charcoal-ink shadow-sm"
                  >
                    {ing}
                  </span>
                ))}
              </div>

              {/* Add to Order Bag + Direct Zomato, Swiggy & WhatsApp Actions */}
              <div className="mt-6 space-y-2.5">
                <ChatkareButton
                  variant="red"
                  size="md"
                  icon={<ShoppingBag className="h-4 w-4" />}
                  onClick={() => {
                    addItem({
                      id: drawerItem.id,
                      name: drawerItem.name,
                      gurmukhi: drawerItem.gurmukhi,
                    });
                    setDrawerItem(null);
                  }}
                  className="w-full"
                >
                  Add to Order Bag
                </ChatkareButton>

                <div className="flex flex-wrap gap-2.5">
                  <ChatkareButton
                    href={brandData.links.zomato}
                    external
                    variant="cream"
                    size="sm"
                    icon={<ExternalLink className="h-3.5 w-3.5" />}
                    className="flex-1"
                  >
                    Zomato
                  </ChatkareButton>
                  <ChatkareButton
                    href={brandData.links.swiggy}
                    external
                    variant="orange"
                    size="sm"
                    icon={<ExternalLink className="h-3.5 w-3.5" />}
                    className="flex-1"
                  >
                    Swiggy
                  </ChatkareButton>
                  <ChatkareButton
                    href={drawerWhatsappHref}
                    external
                    variant="yellow"
                    size="sm"
                    icon={<ExternalLink className="h-3.5 w-3.5" />}
                    className="flex-1"
                  >
                    WhatsApp
                  </ChatkareButton>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
