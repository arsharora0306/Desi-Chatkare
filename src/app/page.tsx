"use client";

import { useState } from "react";
import { Preloader } from "@/components/sections/Preloader";
import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { StorySection } from "@/components/sections/StorySection";
import { FoodDiscoverySection } from "@/components/sections/FoodDiscoverySection";
import { InteractiveMenuSection } from "@/components/sections/InteractiveMenuSection";
import { SignatureShowcaseSection } from "@/components/sections/SignatureShowcaseSection";
import { BrandIntroSection } from "@/components/sections/BrandIntroSection";
import { OwnersSection } from "@/components/sections/OwnersSection";
import { MascotExperienceSection } from "@/components/sections/MascotExperienceSection";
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
        {/* Wave 1: Sections 3–5 */}
        <HeroSection onOpenOrderModal={openOrderModal} />
        <StorySection />
        <FoodDiscoverySection onOpenOrderModal={openOrderModal} />

        {/* Wave 2: Sections 6–10 */}
        <InteractiveMenuSection />
        <SignatureShowcaseSection onOpenOrderModal={openOrderModal} />
        <BrandIntroSection />
        <OwnersSection />
        <MascotExperienceSection />

        {/* Anchor Target for Wave 3 */}
        <section
          id="visit"
          aria-label="Visit Us coming in Wave 3"
          className="border-t-[3px] border-charcoal-ink bg-warm-cream py-12 text-center"
        >
          <p className="font-display text-sm font-extrabold uppercase tracking-widest text-charcoal-ink/50">
            Visit Us &amp; Footer — Coming in Wave 3
          </p>
        </section>
      </main>

      <OrderModal isOpen={isOrderOpen} onClose={closeOrderModal} />
    </div>
  );
}
