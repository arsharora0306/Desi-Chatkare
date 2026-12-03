"use client";

import { useState } from "react";
import Image from "next/image";
import { Flame, Sparkles, ShoppingBag, Phone, MapPin } from "lucide-react";
import { brandAssets, brandData } from "@/lib/brandData";
import { ChatkareButton } from "@/components/ui/ChatkareButton";
import { PunjabiBadge } from "@/components/ui/PunjabiBadge";
import { OrderModal } from "@/components/ui/OrderModal";

const COLOR_SWATCHES = [
  { name: "Chatkare Red", hex: "#E62E2D", bgClass: "bg-chatkare-red", darkText: false },
  { name: "Mango Yellow", hex: "#FFB800", bgClass: "bg-mango-yellow", darkText: true },
  { name: "Masala Orange", hex: "#FF6B00", bgClass: "bg-masala-orange", darkText: false },
  { name: "Warm Cream", hex: "#FFF8EB", bgClass: "bg-warm-cream", darkText: true },
  { name: "Pure White", hex: "#FFFFFF", bgClass: "bg-pure-white", darkText: true },
  { name: "Charcoal Ink", hex: "#181412", bgClass: "bg-charcoal-ink", darkText: false },
] as const;

export default function DesignSystemShowcasePage() {
  const [isOrderOpen, setIsOrderOpen] = useState(false);

  return (
    <div className="min-h-screen bg-warm-cream text-charcoal-ink halftone-bg">
      {/* Top Marquee Strip */}
      <div className="overflow-hidden border-b-[3px] border-charcoal-ink bg-mango-yellow py-2.5">
        <div className="flex w-max animate-marquee-left gap-8 whitespace-nowrap font-display text-sm sm:text-base font-extrabold uppercase tracking-wider">
          {[...brandData.taglines, ...brandData.taglines].map((line, index) => (
            <span key={index} className="inline-flex items-center gap-3">
              <span>{line}</span>
              <span aria-hidden="true" className="text-chatkare-red">
                ★
              </span>
            </span>
          ))}
        </div>
      </div>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-5 py-10 sm:px-8 sm:py-14">
        {/* Hero / Brand Assets Showcase */}
        <section className="pop-card-lg rounded-3xl bg-pure-white p-6 sm:p-10">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="flex-1 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <PunjabiBadge variant="yellow" tilt="left" icon={<Sparkles className="h-4 w-4" />}>
                  PHASE 3 DESIGN SYSTEM
                </PunjabiBadge>
                <PunjabiBadge variant="red" tilt="right">
                  ਓਏ ਹੋਏ! • OYE HOYE!
                </PunjabiBadge>
              </div>

              <h1 className="font-display text-4xl sm:text-6xl font-extrabold uppercase leading-[0.95] tracking-tight">
                {brandData.name}
              </h1>

              <p className="max-w-xl text-base sm:text-lg font-medium text-charcoal-ink/85">
                Bright, colourful Punjabi pop-art &amp; modern editorial design
                system. Built for <span className="font-bold">Full Desi. Full Chatkara.</span>
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <ChatkareButton
                  variant="red"
                  size="lg"
                  icon={<ShoppingBag className="h-5 w-5" />}
                  onClick={() => setIsOrderOpen(true)}
                >
                  Order Now
                </ChatkareButton>

                <ChatkareButton
                  variant="yellow"
                  size="lg"
                  href={brandData.phoneHref}
                  icon={<Phone className="h-5 w-5" />}
                >
                  {brandData.phone}
                </ChatkareButton>
              </div>
            </div>

            {/* Official Brand Assets */}
            <div className="grid w-full max-w-md grid-cols-2 gap-4">
              <div className="pop-card flex flex-col items-center justify-center rounded-2xl bg-warm-cream p-4">
                <div className="relative h-28 w-28 overflow-hidden rounded-full border-[3px] border-charcoal-ink bg-pure-white">
                  <Image
                    src={brandAssets.circularLogo}
                    alt="Desi Chatkare circular logo"
                    fill
                    sizes="112px"
                    className="object-cover"
                    priority
                  />
                </div>
                <span className="mt-2.5 text-xs font-bold uppercase tracking-wider text-charcoal-ink/75">
                  Circular Logo
                </span>
              </div>

              <div className="pop-card flex flex-col items-center justify-center rounded-2xl bg-mango-yellow/25 p-4">
                <div className="relative h-28 w-28">
                  <Image
                    src={brandAssets.chefMascot}
                    alt="Desi Chatkare chef mascot"
                    fill
                    sizes="112px"
                    className="object-contain"
                    priority
                  />
                </div>
                <span className="mt-2.5 text-xs font-bold uppercase tracking-wider text-charcoal-ink/75">
                  Chef Mascot
                </span>
              </div>

              <div className="pop-card col-span-2 flex flex-col items-center justify-center rounded-2xl bg-chatkare-red/10 p-4">
                <div className="relative h-20 w-full">
                  <Image
                    src={brandAssets.wordmark}
                    alt="Desi Chatkare wordmark"
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-contain"
                    priority
                  />
                </div>
                <span className="mt-2 text-xs font-bold uppercase tracking-wider text-charcoal-ink/75">
                  Official Wordmark
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Colour Palette */}
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase">
              Brand Colour Palette
            </h2>
            <PunjabiBadge variant="orange" tilt="right">
              ਰੰਗਲਾ ਪੰਜਾਬ
            </PunjabiBadge>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {COLOR_SWATCHES.map((swatch) => (
              <div
                key={swatch.hex}
                className="pop-card overflow-hidden rounded-2xl bg-pure-white"
              >
                <div
                  className={`h-24 w-full border-b-[3px] border-charcoal-ink ${swatch.bgClass}`}
                />
                <div className="p-3">
                  <p className="font-display text-sm font-extrabold">
                    {swatch.name}
                  </p>
                  <p className="font-mono text-xs font-semibold text-charcoal-ink/70">
                    {swatch.hex}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Typography Scale (English + Gurmukhi) */}
        <section className="pop-card rounded-3xl bg-pure-white p-6 sm:p-8 space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase">
            Typography Scale (English &amp; Gurmukhi)
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-3 rounded-2xl border-2 border-charcoal-ink/15 bg-warm-cream p-5">
              <span className="inline-block rounded-md bg-charcoal-ink px-2.5 py-1 text-xs font-bold uppercase text-warm-cream">
                Syne (--font-display)
              </span>
              <p className="font-display text-4xl font-extrabold uppercase leading-none">
                FULL DESI. FULL CHATKARA.
              </p>
              <p className="font-display text-2xl font-bold uppercase text-chatkare-red">
                JITHE SWAAD, OTHE CHATKARE!
              </p>
            </div>

            <div className="space-y-3 rounded-2xl border-2 border-charcoal-ink/15 bg-warm-cream p-5">
              <span className="inline-block rounded-md bg-chatkare-red px-2.5 py-1 text-xs font-bold uppercase text-pure-white">
                Baloo Paaji 2 + Noto Sans Gurmukhi (--font-gurmukhi)
              </span>
              <p className="font-gurmukhi text-3xl sm:text-4xl font-extrabold text-charcoal-ink">
                ਓਏ ਹੋਏ! ਸਵਾਦ ਆ ਗਿਆ!
              </p>
              <p className="font-gurmukhi text-xl font-bold text-masala-orange">
                ਚੱਖ ਲਓ ਜੀ! ਕੀ ਗੱਲ ਆ? ਜਿੱਥੇ ਸਵਾਦ, ਉੱਥੇ ਚਟਕਾਰੇ!
              </p>
            </div>
          </div>

          <div className="rounded-2xl border-2 border-charcoal-ink/15 bg-warm-cream p-5">
            <span className="inline-block rounded-md bg-mango-yellow px-2.5 py-1 text-xs font-bold uppercase text-charcoal-ink">
              Plus Jakarta Sans (--font-sans)
            </span>
            <p className="mt-2.5 text-base sm:text-lg font-medium leading-relaxed text-charcoal-ink">
              Clean, high-contrast editorial body copy paired with tactile pop-art
              cards. Visit us at{" "}
              <span className="font-bold">{brandData.address}</span>.
            </p>
          </div>
        </section>

        {/* Sticker Badges & Button Variants */}
        <section className="grid gap-6 lg:grid-cols-2">
          <div className="pop-card rounded-3xl bg-pure-white p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-2xl font-extrabold uppercase">
              Punjabi Sticker Badges
            </h2>
            <div className="flex flex-wrap gap-4 pt-2">
              <PunjabiBadge variant="yellow" tilt="left" icon={<Flame className="h-4 w-4" />}>
                OYE HOYE!
              </PunjabiBadge>
              <PunjabiBadge variant="red" tilt="right">
                FULL CHATKARA!
              </PunjabiBadge>
              <PunjabiBadge variant="orange" tilt="left">
                ਓਏ ਹੋਏ!
              </PunjabiBadge>
              <PunjabiBadge variant="cream" tilt="right">
                ਸਵਾਦ ਆ ਗਿਆ!
              </PunjabiBadge>
              <PunjabiBadge variant="white" tilt="none">
                CHAKH LO JI!
              </PunjabiBadge>
            </div>
          </div>

          <div className="pop-card rounded-3xl bg-pure-white p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-2xl font-extrabold uppercase">
              Chatkare Tactile Buttons
            </h2>
            <div className="flex flex-wrap gap-3.5">
              <ChatkareButton variant="red" onClick={() => setIsOrderOpen(true)}>
                Order Now (Modal)
              </ChatkareButton>
              <ChatkareButton variant="yellow">Mango Yellow</ChatkareButton>
              <ChatkareButton variant="orange">Masala Orange</ChatkareButton>
              <ChatkareButton variant="cream">Warm Cream</ChatkareButton>
              <ChatkareButton variant="dark">Charcoal Ink</ChatkareButton>
            </div>
          </div>
        </section>

        {/* Footer Info Strip */}
        <footer className="pop-card flex flex-col items-start justify-between gap-3 rounded-2xl bg-charcoal-ink px-6 py-4 text-sm font-medium text-warm-cream sm:flex-row sm:items-center">
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 text-mango-yellow shrink-0" />
            {brandData.address}
          </span>
          <span className="text-mango-yellow font-bold">
            Open Daily: {brandData.openingHours}
          </span>
        </footer>
      </main>

      <OrderModal isOpen={isOrderOpen} onClose={() => setIsOrderOpen(false)} />
    </div>
  );
}
