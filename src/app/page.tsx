"use client";

import { useState } from "react";
import { Preloader } from "@/components/sections/Preloader";
import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { StorySection } from "@/components/sections/StorySection";
import { FoodDiscoverySection } from "@/components/sections/FoodDiscoverySection";
import { OrderModal } from "@/components/ui/OrderModal";

export default function HomePage() {
  const [isOrderOpen, setIsOrderOpen] = useState(false);

  const openOrderModal = () => setIsOrderOpen(true);
  const closeOrderModal = () => setIsOrderOpen(false);

  return (
    <div className="min-h-screen bg-warm-cream text-charcoal-ink">
      <Preloader />
      <Navbar onOpenOrderModal={openOrderModal} />

      <main>
        <HeroSection onOpenOrderModal={openOrderModal} />
        <StorySection />
        <FoodDiscoverySection onOpenOrderModal={openOrderModal} />

        {/* Anchor Targets for Waves 2 & 3 */}
        <section
          id="menu"
          aria-label="Menu coming in Wave 2"
          className="border-t-[3px] border-charcoal-ink bg-warm-cream py-12 text-center"
        >
          <p className="font-display text-sm font-extrabold uppercase tracking-widest text-charcoal-ink/50">
            Menu Showcase — Coming in Wave 2
          </p>
        </section>

        <section
          id="founders"
          aria-label="Founders coming in Wave 3"
          className="border-t-[3px] border-charcoal-ink bg-pure-white py-12 text-center"
        >
          <p className="font-display text-sm font-extrabold uppercase tracking-widest text-charcoal-ink/50">
            Founders &amp; Hospitality — Coming in Wave 3
          </p>
        </section>

        <section
          id="visit"
          aria-label="Visit Us coming in Wave 3"
          className="border-t-[3px] border-charcoal-ink bg-warm-cream py-12 text-center"
        >
          <p className="font-display text-sm font-extrabold uppercase tracking-widest text-charcoal-ink/50">
            Visit Us — Coming in Wave 3
          </p>
        </section>
      </main>

      <OrderModal isOpen={isOrderOpen} onClose={closeOrderModal} />
    </div>
  );
}
