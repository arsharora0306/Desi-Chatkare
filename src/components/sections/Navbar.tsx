"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Flame, Menu, ShoppingBag, Sun, X } from "lucide-react";
import { brandData } from "@/lib/brandData";
import { ChatkareButton } from "@/components/ui/ChatkareButton";
import { useTheme } from "@/components/ui/ThemeProvider";

export interface NavbarProps {
  onOpenOrderModal: () => void;
}

const NAV_LINKS = [
  { label: "Menu", href: "#menu" },
  { label: "Cravings", href: "#cravings" },
  { label: "Visit Us", href: "#visit" },
  { label: "Story", href: "#story" },
  { label: "Founders", href: "#founders" },
] as const;

/**
 * Section 2 — Floating Warm Cream pill navigation bar with mobile drawer.
 */
export function Navbar({ onOpenOrderModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const handleMobileNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-warm-cream/95 pt-3 pb-1 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <nav
          aria-label="Primary Navigation"
          className="flex items-center justify-between rounded-full border-[1.5px] border-charcoal-ink bg-warm-cream px-3.5 py-2 sm:px-5 sm:py-2.5 shadow-[4px_4px_0px_#1A1A1A]"
        >
        {/* Left: Circular Logo + Crisp HTML Brand Name */}
        <a
          href="#"
          className="flex items-center gap-2.5 sm:gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mango-yellow/60 rounded-full"
          aria-label={`${brandData.name} Home`}
        >
          <div className="relative h-10 w-10 sm:h-11 sm:w-11 shrink-0 overflow-hidden rounded-full border-[1.5px] border-charcoal-ink bg-pure-white shadow-[2px_2px_0px_#1A1A1A]">
            <Image
              src={brandData.assets.circularLogo}
              alt={`${brandData.name} circular logo`}
              fill
              sizes="44px"
              className="object-cover"
              priority
            />
          </div>
          <span className="font-display text-base sm:text-xl font-extrabold tracking-tight text-charcoal-ink leading-none whitespace-nowrap">
            {brandData.name}
          </span>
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

        {/* Right: Theme Switcher + Order Now CTA + Mobile Hamburger */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "day"
                ? "Switch to Night Tandoor theme"
                : "Switch to Street Chaat day theme"
            }
            className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-charcoal-ink bg-pure-white px-3 py-1.5 font-mono text-xs font-bold text-charcoal-ink shadow-[2px_2px_0px_#1C1917] transition-transform hover:-translate-x-[1px] hover:-translate-y-[1px] cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mango-yellow/60"
          >
            {theme === "day" ? (
              <>
                <Sun className="h-3.5 w-3.5 text-masala-orange" />
                <span className="hidden sm:inline">Street Chaat</span>
              </>
            ) : (
              <>
                <Flame className="h-3.5 w-3.5 text-chatkare-red" />
                <span className="hidden sm:inline">Night Tandoor</span>
              </>
            )}
          </button>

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
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-charcoal-ink bg-mango-yellow text-charcoal-ink shadow-[3px_3px_0px_#1A1A1A] transition-transform active:translate-y-0.5 lg:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mango-yellow/60"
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
      </div>
    </header>
  );
}
