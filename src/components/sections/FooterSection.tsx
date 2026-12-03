"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ExternalLink, Phone, ShoppingBag } from "lucide-react";
import { brandData } from "@/lib/brandData";
import { ChatkareButton } from "@/components/ui/ChatkareButton";
import { PunjabiBadge } from "@/components/ui/PunjabiBadge";

export interface FooterSectionProps {
  onOpenOrderModal: () => void;
}

const FOOTER_LINKS = [
  { label: "Story", href: "#story" },
  { label: "Cravings", href: "#cravings" },
  { label: "Menu", href: "#menu" },
  { label: "Founders", href: "#founders" },
  { label: "Visit Us", href: "#visit" },
] as const;

/**
 * Section 15 — Scene 7: Animated Grand Finale Footer.
 * Bold Chatkare Red background with halftone accents, official brand assets,
 * navigation, and Zomato/Swiggy/Instagram links.
 */
export function FooterSection({ onOpenOrderModal }: FooterSectionProps) {
  return (
    <footer className="relative overflow-hidden border-t border-charcoal-ink/10 bg-chatkare-red text-pure-white halftone-bg">
      <div className="mx-auto w-full max-w-6xl px-5 pt-16 pb-28 sm:px-8 sm:pt-20 sm:pb-28">
        {/* Top Finale Stage */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="pop-card-lg grid items-center gap-8 rounded-[2rem] bg-warm-cream p-6 text-charcoal-ink sm:p-10 lg:grid-cols-12"
        >
          <div className="space-y-4 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-charcoal-ink/15 bg-pure-white shadow-sm">
                <Image
                  src={brandData.assets.circularLogo}
                  alt={`${brandData.name} circular logo`}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-charcoal-ink">
                {brandData.name}
              </span>
            </div>

            <PunjabiBadge variant="yellow" tilt="left">
              ਸਵਾਦ ਆ ਗਿਆ! • FULL DESI. FULL CHATKARA.
            </PunjabiBadge>

            <h2 className="font-display text-3xl font-extrabold uppercase leading-[0.95] tracking-tight text-charcoal-ink sm:text-5xl">
              SWAAD AA GAYA! JITHE SWAAD, OTHE CHATKARE!
            </h2>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <ChatkareButton
                variant="red"
                size="md"
                onClick={onOpenOrderModal}
                icon={<ShoppingBag className="h-4 w-4" />}
              >
                Order Now
              </ChatkareButton>

              <ChatkareButton
                variant="yellow"
                size="md"
                href={brandData.phoneHref}
                icon={<Phone className="h-4 w-4" />}
              >
                {brandData.phone}
              </ChatkareButton>
            </div>
          </div>

          {/* Official Chef Mascot (seamless unboxed, object-contain) */}
          {brandData.showMascot && (
            <div className="mx-auto flex w-full max-w-[220px] items-center justify-center lg:col-span-4">
              <div className="relative aspect-square w-full">
                <Image
                  src={brandData.assets.chefMascot}
                  alt={`${brandData.name} Chef Mascot`}
                  fill
                  sizes="220px"
                  className="object-contain drop-shadow-[0_18px_28px_rgba(23,19,17,0.2)]"
                />
              </div>
            </div>
          )}
        </motion.div>

        {/* Bottom Links & Copyright Row */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t-2 border-pure-white/25 pt-8 md:flex-row md:items-center">
          <nav aria-label="Footer Navigation">
            <ul className="flex flex-wrap gap-4 sm:gap-6">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-display text-sm font-extrabold uppercase tracking-wider text-pure-white transition-colors hover:text-mango-yellow"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={brandData.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-mango-yellow px-3.5 py-1.5 font-display text-xs font-bold uppercase text-charcoal-ink shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              Instagram
            </a>
            <a
              href={brandData.links.zomato}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-pure-white px-3.5 py-1.5 font-display text-xs font-bold uppercase text-charcoal-ink shadow-sm transition-transform hover:-translate-y-0.5"
            >
              Zomato <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href={brandData.links.swiggy}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-masala-orange px-3.5 py-1.5 font-display text-xs font-bold uppercase text-pure-white shadow-sm transition-transform hover:-translate-y-0.5"
            >
              Swiggy <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 text-xs font-semibold text-warm-cream/90 sm:flex-row sm:items-center">
          <p>
            © 2026 {brandData.name}. All rights reserved.
          </p>
          <p>{brandData.address}</p>
        </div>
      </div>
    </footer>
  );
}
