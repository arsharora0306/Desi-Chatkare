"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowDownRight, ShoppingBag, Sparkles } from "lucide-react";
import { brandData } from "@/lib/brandData";
import { ChatkareButton } from "@/components/ui/ChatkareButton";
import { PunjabiBadge } from "@/components/ui/PunjabiBadge";

export interface HeroSectionProps {
  onOpenOrderModal: () => void;
}

/**
 * Section 3 — Scene 1: The Grand Welcome.
 * Full-viewport Punjabi pop-art split hero with the official 3D Chef Mascot.
 */
export function HeroSection({ onOpenOrderModal }: HeroSectionProps) {
  return (
    <section
      aria-label="Welcome to Desi Chatkare"
      className="relative overflow-hidden bg-gradient-to-b from-mango-yellow via-[#ffd25a] to-warm-cream pt-8 pb-16 sm:pt-12 sm:pb-24 halftone-bg"
    >
      {/* Decorative Starburst SVG Accent (Top Left) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        data-gsap="parallax"
        data-gsap-speed="-24"
        data-scroll-object
        data-scroll-speed="-28"
        data-scroll-rotate="24"
        className="pointer-events-none absolute -left-8 top-10 h-28 w-28 text-chatkare-red/25 sm:h-36 sm:w-36"
      >
        <path
          fill="currentColor"
          d="M60 0 L72 42 L114 30 L82 60 L114 90 L72 78 L60 120 L48 78 L6 90 L38 60 L6 30 L48 42 Z"
        />
      </svg>

      {/* Decorative Chilli / Spice Accent (Bottom Right) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        data-gsap="parallax"
        data-gsap-speed="-18"
        data-scroll-object
        data-scroll-speed="-20"
        data-scroll-rotate="-18"
        className="pointer-events-none absolute -right-6 bottom-12 h-24 w-24 text-masala-orange/30 sm:h-32 sm:w-32"
      >
        <circle cx="60" cy="60" r="46" fill="none" stroke="currentColor" strokeWidth="8" strokeDasharray="14 10" />
        <circle cx="60" cy="60" r="18" fill="currentColor" />
      </svg>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        {/* Left Column: Headline, Gurmukhi Greeting, CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start gap-5 lg:col-span-7"
        >
          <PunjabiBadge
            variant="red"
            tilt="left"
            icon={<Sparkles className="h-4 w-4" />}
          >
            FULL DESI • FULL CHATKARA
          </PunjabiBadge>

          <div className="space-y-2">
            <h1 className="font-display text-4xl font-extrabold uppercase leading-[0.94] tracking-tight text-charcoal-ink sm:text-6xl xl:text-7xl">
              OYE HOYE!{" "}
              <span className="inline-block rounded-2xl border-[3px] border-charcoal-ink bg-pure-white px-3 py-1 text-chatkare-red shadow-[5px_5px_0px_#181412]">
                SWAGAT HAI JI!
              </span>
            </h1>

            <p className="font-gurmukhi text-2xl font-extrabold text-charcoal-ink sm:text-3xl pt-1">
              ਓਏ ਹੋਏ! ਸਵਾਗਤ ਹੈ ਜੀ!
            </p>
          </div>

          <p className="max-w-xl text-base font-semibold leading-relaxed text-charcoal-ink/85 sm:text-lg">
            Pull up a chair and bring your biggest appetite. From tangy chaat
            kicks to smoky tandoori plates, every bite at{" "}
            <span className="font-extrabold text-chatkare-red">
              {brandData.name}
            </span>{" "}
            is made to celebrate bold Punjabi flavour and warm dil-se
            hospitality.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <ChatkareButton
              variant="red"
              size="lg"
              onClick={onOpenOrderModal}
              icon={<ShoppingBag className="h-5 w-5" />}
            >
              Order Now
            </ChatkareButton>

            <ChatkareButton
              variant="cream"
              size="lg"
              href="#menu"
              icon={<ArrowDownRight className="h-5 w-5" />}
            >
              Explore the Menu
            </ChatkareButton>
          </div>
        </motion.div>

        {/* Right Column: Layered Pop-Art Stage for Official Chef Mascot */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:col-span-5"
        >
          {/* Offset Pop-Art Backdrop Layer */}
          <div
            aria-hidden="true"
            data-scroll-object
            data-scroll-speed="-14"
            data-scroll-rotate="4"
            className="absolute inset-0 translate-x-3 translate-y-3 rotate-2 rounded-[2rem] border-[3px] border-charcoal-ink bg-chatkare-red"
          />

          <div className="pop-card-lg relative rounded-[2rem] bg-pure-white p-5 sm:p-6">
            {/* Inner Sunburst Accent */}
            <div className="relative flex aspect-square w-full items-center justify-center rounded-2xl border-[2.5px] border-charcoal-ink bg-gradient-to-b from-warm-cream to-mango-yellow/40 p-3">
              <Image
                src={brandData.assets.chefMascot}
                alt={`${brandData.name} official 3D Chef Mascot`}
                fill
                sizes="(max-width: 768px) 90vw, 420px"
                className="object-contain p-2"
                priority
              />
            </div>

            {/* Floating Catchphrase Badges */}
            <div
              data-gsap="parallax"
              data-gsap-speed="-14"
              data-scroll-object
              data-scroll-speed="-18"
              data-scroll-rotate="-5"
              className="pointer-events-none absolute -left-4 -top-4 sm:-left-6"
            >
              <PunjabiBadge variant="yellow" tilt="left">
                CHAKH LO JI!
              </PunjabiBadge>
            </div>

            <div
              data-gsap="parallax"
              data-gsap-speed="-10"
              data-scroll-object
              data-scroll-speed="-12"
              data-scroll-rotate="5"
              className="pointer-events-none absolute -bottom-4 -right-3 sm:-right-5"
            >
              <PunjabiBadge variant="orange" tilt="right">
                SWAAD AA GAYA!
              </PunjabiBadge>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
