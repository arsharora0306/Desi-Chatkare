"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { brandData } from "@/lib/brandData";
import { ChatkareButton } from "@/components/ui/ChatkareButton";

export interface NavbarProps {
  onOpenOrderModal: () => void;
}

const NAV_LINKS = [
  { label: "Story", href: "#story" },
  { label: "Cravings", href: "#cravings" },
  { label: "Menu", href: "#menu" },
  { label: "Founders", href: "#founders" },
  { label: "Visit Us", href: "#visit" },
] as const;

/**
 * Section 2 — Floating Warm Cream pill navigation bar with mobile drawer.
 */
export function Navbar({ onOpenOrderModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-3 z-40 mx-auto w-full max-w-6xl px-4 sm:px-6">
      <nav
        aria-label="Primary Navigation"
        className="flex items-center justify-between rounded-full border-[3px] border-charcoal-ink bg-warm-cream px-3.5 py-2 sm:px-5 sm:py-2.5 shadow-[6px_6px_0px_#181412]"
      >
        {/* Left: Circular Logo + Wordmark */}
        <a
          href="#"
          className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mango-yellow rounded-full"
          aria-label={`${brandData.name} Home`}
        >
          <div className="relative h-10 w-10 sm:h-11 sm:w-11 shrink-0 overflow-hidden rounded-full border-[2.5px] border-charcoal-ink bg-pure-white">
            <Image
              src={brandData.assets.circularLogo}
              alt={`${brandData.name} circular logo`}
              fill
              sizes="44px"
              className="object-cover"
              priority
            />
          </div>
          <div className="relative h-10 w-36 sm:h-11 sm:w-44 shrink-0 rounded-xl bg-pure-white/80 px-2 py-0.5 border border-charcoal-ink/15">
            <Image
              src={brandData.assets.wordmark}
              alt={brandData.name}
              fill
              sizes="(max-width: 640px) 144px, 176px"
              className="object-contain object-center p-0.5"
              priority
            />
          </div>
        </a>

        {/* Center: Desktop Anchor Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-3.5 py-1.5 font-display text-sm font-bold uppercase tracking-wide text-charcoal-ink transition-colors hover:bg-mango-yellow focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mango-yellow"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Order Now CTA + Mobile Hamburger */}
        <div className="flex items-center gap-2.5">
          <ChatkareButton
            variant="red"
            size="sm"
            onClick={onOpenOrderModal}
            icon={<ShoppingBag className="h-4 w-4" />}
            className="hidden sm:inline-flex"
          >
            Order Now
          </ChatkareButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border-[2.5px] border-charcoal-ink bg-mango-yellow text-charcoal-ink shadow-[3px_3px_0px_#181412] transition-transform active:translate-y-0.5 lg:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mango-yellow"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={2.75} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={2.75} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pop-card mt-3 rounded-3xl bg-warm-cream p-5 lg:hidden"
          >
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={handleMobileNavClick}
                    className="block rounded-2xl border-2 border-transparent px-4 py-2.5 font-display text-base font-extrabold uppercase tracking-wide text-charcoal-ink transition-colors hover:border-charcoal-ink hover:bg-mango-yellow"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-4 border-t-2 border-charcoal-ink/15 pt-4">
              <ChatkareButton
                variant="red"
                size="md"
                icon={<ShoppingBag className="h-4 w-4" />}
                onClick={() => {
                  setMobileOpen(false);
                  onOpenOrderModal();
                }}
                className="w-full"
              >
                Order Now
              </ChatkareButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
