"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Flame, RotateCcw, Send, Sparkles } from "lucide-react";
import { ChatkareButton } from "@/components/ui/ChatkareButton";
import { PunjabiBadge } from "@/components/ui/PunjabiBadge";

export type ChaatAnimationType = "drop" | "splash" | "drizzle" | "sprinkle";

export interface ChaatTopping {
  readonly id: string;
  readonly name: string;
  readonly gurmukhi: string;
  readonly image: string;
  readonly thumbnail: string;
  readonly zIndex: number;
  readonly tangy: number;
  readonly spice: number;
  readonly crunch: number;
  readonly animationType: ChaatAnimationType;
  readonly fallbackColor: string;
}

const TOPPINGS: readonly ChaatTopping[] = [
  {
    id: "crispy-puris",
    name: "Crispy Puris",
    gurmukhi: "ਕੁਰਕੁਰੀ ਪੂਰੀ",
    image: "/media/crispy-puris.png",
    thumbnail: "/media/crispy-puris.png",
    zIndex: 10,
    tangy: 10,
    spice: 10,
    crunch: 45,
    animationType: "drop",
    fallbackColor: "#E89B2D",
  },
  {
    id: "pudina-pani",
    name: "Teekha Pudina Pani",
    gurmukhi: "ਤੀਖਾ ਪੁਦੀਨਾ",
    image: "/media/pudina-pani.png",
    thumbnail: "/media/pudina-pani.png",
    zIndex: 20,
    tangy: 35,
    spice: 45,
    crunch: 5,
    animationType: "splash",
    fallbackColor: "#1E824C",
  },
  {
    id: "meethi-saunth",
    name: "Meethi Saunth",
    gurmukhi: "ਮਿੱਠੀ ਸੌਂਠ",
    image: "/media/meethi-saunth.png",
    thumbnail: "/media/meethi-saunth.png",
    zIndex: 30,
    tangy: 30,
    spice: 10,
    crunch: 5,
    animationType: "drizzle",
    fallbackColor: "#7A2016",
  },
  {
    id: "whipped-dahi",
    name: "Whipped Dahi",
    gurmukhi: "ਠੰਡਾ ਦਹੀਂ",
    image: "/media/whipped-dahi.png",
    thumbnail: "/media/whipped-dahi.png",
    zIndex: 40,
    tangy: 20,
    spice: -5,
    crunch: 5,
    animationType: "drop",
    fallbackColor: "#FAF5EB",
  },
  {
    id: "nylon-sev",
    name: "Nylon Sev",
    gurmukhi: "ਨਾਈਲੋਨ ਸੇਵ",
    image: "/media/nylon-sev.png",
    thumbnail: "/media/nylon-sev.png",
    zIndex: 50,
    tangy: 5,
    spice: 15,
    crunch: 35,
    animationType: "sprinkle",
    fallbackColor: "#FFB800",
  },
  {
    id: "anar-dana",
    name: "Anar Dana",
    gurmukhi: "ਅਨਾਰ ਦਾਣਾ",
    image: "/media/anar-dana.png",
    thumbnail: "/media/anar-dana.png",
    zIndex: 60,
    tangy: 25,
    spice: 10,
    crunch: 15,
    animationType: "sprinkle",
    fallbackColor: "#C81E2B",
  },
] as const;

function getToppingMotion(type: ChaatAnimationType) {
  switch (type) {
    case "splash":
      return {
        initial: { opacity: 0, scale: 0.35 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.5 },
        transition: { type: "spring" as const, stiffness: 260, damping: 20 },
      };
    case "drizzle":
      return {
        initial: { opacity: 0, scale: 0.75, y: -12 },
        animate: { opacity: 1, scale: 1, y: 0 },
        exit: { opacity: 0, scale: 0.8 },
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
      };
    case "sprinkle":
      return {
        initial: { opacity: 0, y: -36, rotate: -14, scale: 1.08 },
        animate: { opacity: 1, y: 0, rotate: 0, scale: 1 },
        exit: { opacity: 0, scale: 0.7 },
        transition: { type: "spring" as const, stiffness: 280, damping: 18 },
      };
    default:
      return {
        initial: { opacity: 0, scale: 1.2, y: -40 },
        animate: { opacity: 1, scale: 1, y: 0 },
        exit: { opacity: 0, scale: 0.65, y: 20 },
        transition: { type: "spring" as const, stiffness: 300, damping: 18 },
      };
  }
}

function FallbackIngredientSvg({ id }: { id: string }) {
  switch (id) {
    case "crispy-puris":
      return (
        <svg viewBox="0 0 240 240" className="h-full w-full drop-shadow-md" aria-hidden="true">
          <circle cx="88" cy="108" r="28" fill="#E89B2D" stroke="#784212" strokeWidth="2.5" />
          <circle cx="148" cy="102" r="28" fill="#DF8E22" stroke="#784212" strokeWidth="2.5" />
          <circle cx="118" cy="148" r="28" fill="#F0A83C" stroke="#784212" strokeWidth="2.5" />
          <circle cx="82" cy="152" r="24" fill="#D9821E" stroke="#784212" strokeWidth="2.5" />
          <circle cx="152" cy="148" r="25" fill="#E89B2D" stroke="#784212" strokeWidth="2.5" />
        </svg>
      );
    case "pudina-pani":
      return (
        <svg viewBox="0 0 240 240" className="h-full w-full drop-shadow-md" aria-hidden="true">
          <path
            d="M72 118 Q120 74 166 112 Q182 146 138 164 Q84 176 72 118 Z"
            fill="#1E824C"
            opacity="0.72"
          />
          <circle cx="94" cy="96" r="6" fill="#27AE60" />
          <circle cx="158" cy="146" r="5" fill="#27AE60" />
        </svg>
      );
    case "meethi-saunth":
      return (
        <svg viewBox="0 0 240 240" className="h-full w-full drop-shadow-md" aria-hidden="true">
          <path
            d="M76 92 Q122 108 158 92 Q120 128 84 146 Q128 152 162 134"
            fill="none"
            stroke="#7A2016"
            strokeWidth="8"
            strokeLinecap="round"
            opacity="0.88"
          />
        </svg>
      );
    case "whipped-dahi":
      return (
        <svg viewBox="0 0 240 240" className="h-full w-full drop-shadow-md" aria-hidden="true">
          <ellipse cx="105" cy="122" rx="34" ry="22" fill="#FAF5EB" stroke="#E5DEC9" strokeWidth="2" />
          <ellipse cx="142" cy="128" rx="26" ry="18" fill="#FFFFFF" stroke="#E5DEC9" strokeWidth="2" />
        </svg>
      );
    case "nylon-sev":
      return (
        <svg viewBox="0 0 240 240" className="h-full w-full drop-shadow-md" aria-hidden="true">
          <path d="M84 96 L112 106 M126 92 L152 104 M92 126 L124 118 M130 138 L156 126 M96 154 L126 158" stroke="#FFB800" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 240 240" className="h-full w-full drop-shadow-md" aria-hidden="true">
          <circle cx="96" cy="108" r="4.5" fill="#C81E2B" />
          <circle cx="136" cy="104" r="4.5" fill="#C81E2B" />
          <circle cx="118" cy="128" r="5" fill="#C81E2B" />
          <circle cx="104" cy="148" r="4" fill="#C81E2B" />
          <circle cx="144" cy="140" r="4.5" fill="#C81E2B" />
        </svg>
      );
  }
}

function ToppingThumbnail({ topping }: { topping: ChaatTopping }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className="relative flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full border border-charcoal-ink/20 bg-warm-cream">
      {!failed ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={topping.thumbnail}
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <span
          aria-hidden="true"
          style={{ backgroundColor: topping.fallbackColor }}
          className="h-4 w-4 rounded-full border border-charcoal-ink/30"
        />
      )}
    </span>
  );
}

/**
 * Section — Photorealistic Layered "Build Your Own Chaat Plate" Lab.
 * Layers transparent PNG ingredients in exact z-index order over a brass thali
 * with resilient SVG fallbacks when local PNGs are absent.
 */
export function ChaatLabSection() {
  const [selectedIds, setSelectedIds] = useState<string[]>([
    "crispy-puris",
    "pudina-pani",
  ]);
  const [thaliImgFailed, setThaliImgFailed] = useState(false);
  const [failedLayers, setFailedLayers] = useState<Record<string, boolean>>({});

  const toggleIngredient = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const selectedItems = useMemo(
    () =>
      TOPPINGS.filter((item) => selectedIds.includes(item.id)).sort(
        (a, b) => a.zIndex - b.zIndex,
      ),
    [selectedIds],
  );

  const meters = useMemo(() => {
    const raw = selectedItems.reduce(
      (acc, item) => ({
        tangy: acc.tangy + item.tangy,
        spice: acc.spice + item.spice,
        crunch: acc.crunch + item.crunch,
      }),
      { tangy: 0, spice: 0, crunch: 0 },
    );

    return [
      {
        label: "Tangy Level",
        value: Math.max(0, Math.min(100, raw.tangy)),
        barClass: "bg-mango-yellow",
      },
      {
        label: "Spice Kick",
        value: Math.max(0, Math.min(100, raw.spice)),
        barClass: "bg-chatkare-red",
      },
      {
        label: "Crunch Factor",
        value: Math.max(0, Math.min(100, raw.crunch)),
        barClass: "bg-masala-orange",
      },
    ];
  }, [selectedItems]);

  const whatsappHref = useMemo(() => {
    const toppingsText =
      selectedItems.length > 0
        ? selectedItems.map((i) => i.name).join(", ")
        : "Chef's Surprise Chaat";
    const msg = `Oye Hoye! I built my custom Desi Chatkare Chaat Plate with: ${toppingsText}. Please prepare it fresh!`;
    return `https://wa.me/917009281249?text=${encodeURIComponent(msg)}`;
  }, [selectedItems]);

  return (
    <section
      id="chaat-lab"
      className="scroll-mt-28 relative bg-pure-white py-16 sm:py-24 halftone-bg"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <PunjabiBadge
              variant="yellow"
              tilt="left"
              icon={<Sparkles className="h-4 w-4" />}
            >
              INTERACTIVE CHAAT LAB • ਆਪਣੀ ਚਾਟ ਬਣਾਓ
            </PunjabiBadge>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-none tracking-tight text-charcoal-ink sm:text-5xl">
              Build Your Own{" "}
              <span className="font-editorial italic text-chatkare-red">
                Chaat Plate
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm font-semibold text-charcoal-ink/80 sm:text-base">
            Layer crisp puris, tangy chutneys, whipped dahi &amp; toppings onto
            the brass thali, then send your custom mix to WhatsApp.
          </p>
        </div>

        <div className="pop-card-lg grid items-center gap-10 bg-warm-cream p-6 sm:p-10 lg:grid-cols-12">
          {/* Left: Ingredient Toggle Pills + Live Meters + WhatsApp CTA */}
          <div className="space-y-6 lg:col-span-6">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-charcoal-ink/75">
                Pick Your Toppings ({selectedItems.length}/{TOPPINGS.length})
              </span>
              <button
                type="button"
                onClick={() => setSelectedIds([])}
                className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-charcoal-ink bg-pure-white px-3 py-1 font-mono text-xs font-bold text-charcoal-ink shadow-[2px_2px_0px_var(--card-shadow)] transition-transform hover:-translate-x-[1px] hover:-translate-y-[1px] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {TOPPINGS.map((item) => {
                const isSelected = selectedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isSelected}
                    data-cursor="topping"
                    onClick={() => toggleIngredient(item.id)}
                    className={[
                      "inline-flex w-full items-center justify-start gap-2 rounded-full border-[1.5px] border-charcoal-ink py-1.5 pl-2 pr-3 font-display text-xs font-bold transition-all cursor-pointer",
                      isSelected
                        ? "bg-chatkare-red text-white shadow-[3px_3px_0px_var(--card-shadow)] -translate-x-[1px] -translate-y-[1px]"
                        : "bg-pure-white text-charcoal-ink shadow-[2px_2px_0px_var(--card-shadow)] hover:bg-mango-yellow/35",
                    ].join(" ")}
                  >
                    <ToppingThumbnail topping={item} />
                    <span className="truncate">{item.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Live Animated Flavor Meters */}
            <div className="space-y-3 rounded-[20px] bg-pure-white p-5 shadow-sm">
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-charcoal-ink/75">
                <Flame className="h-4 w-4 text-chatkare-red" />
                Live Flavour Profile
              </div>
              {meters.map((meter) => (
                <div key={meter.label} className="space-y-1">
                  <div className="flex justify-between font-mono text-xs font-bold text-charcoal-ink">
                    <span>{meter.label}</span>
                    <span>{meter.value}%</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-warm-cream">
                    <motion.div
                      initial={false}
                      animate={{ width: `${meter.value}%` }}
                      transition={{ type: "spring", stiffness: 260, damping: 24 }}
                      className={`h-full rounded-full ${meter.barClass}`}
                    />
                  </div>
                </div>
              ))}
            </div>

            <ChatkareButton
              href={whatsappHref}
              external
              variant="yellow"
              size="lg"
              icon={<Send className="h-5 w-5" />}
              className="w-full"
            >
              Send Custom Plate to WhatsApp
            </ChatkareButton>
          </div>

          {/* Right: Layered Top-Down Hammered Brass Thali Stage */}
          <div
            data-cursor="topping"
            className="flex flex-col items-center justify-center lg:col-span-6"
          >
            <div className="relative mx-auto h-[250px] w-[250px] sm:h-[340px] sm:w-[340px] overflow-visible">
              {/* Base Hammered Brass Thali (z-0) */}
              <div className="absolute inset-0 z-0 flex items-center justify-center">
                {!thaliImgFailed ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src="/media/brass-thali.png"
                    alt="Top-down hammered brass thali"
                    loading="lazy"
                    onError={() => setThaliImgFailed(true)}
                    className="h-full w-full object-contain drop-shadow-xl"
                  />
                ) : (
                  <svg
                    viewBox="0 0 260 260"
                    className="h-full w-full drop-shadow-xl"
                    aria-label="Hammered brass thali"
                  >
                    <defs>
                      <radialGradient id="brassThaliGrad" cx="45%" cy="40%" r="60%">
                        <stop offset="0%" stopColor="#FCE38A" />
                        <stop offset="55%" stopColor="#D49B2A" />
                        <stop offset="100%" stopColor="#9A6814" />
                      </radialGradient>
                    </defs>
                    <circle
                      cx="130"
                      cy="130"
                      r="122"
                      fill="url(#brassThaliGrad)"
                      stroke="#6E470B"
                      strokeWidth="3"
                    />
                    <circle
                      cx="130"
                      cy="130"
                      r="96"
                      fill="none"
                      stroke="#7D520D"
                      strokeWidth="2"
                      opacity="0.55"
                    />
                  </svg>
                )}
              </div>

              {selectedItems.length === 0 && (
                <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-10 text-center">
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#1C1917]/75">
                    Tap toppings to layer your thali
                  </p>
                </div>
              )}

              {/* Layered Ingredient PNGs / Resilient SVG Fallbacks */}
              <AnimatePresence>
                {selectedItems.map((item) => {
                  const motionCfg = getToppingMotion(item.animationType);
                  const isSvgFallback = Boolean(failedLayers[item.id]);

                  return (
                    <motion.div
                      key={item.id}
                      style={{ zIndex: item.zIndex }}
                      initial={motionCfg.initial}
                      animate={motionCfg.animate}
                      exit={motionCfg.exit}
                      transition={motionCfg.transition}
                      className="pointer-events-none absolute inset-0 flex items-center justify-center p-4"
                    >
                      {!isSvgFallback ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          onError={() =>
                            setFailedLayers((prev) => ({
                              ...prev,
                              [item.id]: true,
                            }))
                          }
                          className="h-full w-full object-contain drop-shadow-md"
                        />
                      ) : (
                        <FallbackIngredientSvg id={item.id} />
                      )}
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
