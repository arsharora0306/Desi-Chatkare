"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import {
  animateHeroEntrance,
  animateParallaxElements,
  animateSectionReveals,
} from "@/animations/gsapChoreography";
import { animateScrollObjects2030 } from "@/animations/scrollObjects2030";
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
import { GallerySection } from "@/components/sections/GallerySection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { InstagramSection } from "@/components/sections/InstagramSection";
import { LocationContactSection } from "@/components/sections/LocationContactSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { OrderModal } from "@/components/ui/OrderModal";

export default function HomePage() {
  const [isOrderOpen, setIsOrderOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const cleanupHero = animateHeroEntrance(mainRef);
      const cleanupReveals = animateSectionReveals(mainRef);
      const cleanupParallax = animateParallaxElements(mainRef);
      const cleanupScrollObjects = animateScrollObjects2030(mainRef);

      return () => {
        cleanupHero();
        cleanupReveals();
        cleanupParallax();
        cleanupScrollObjects();
      };
    },
    { scope: mainRef },
  );

  const openOrderModal = () => setIsOrderOpen(true);
  const closeOrderModal = () => setIsOrderOpen(false);

  return (
    <div className="min-h-screen bg-warm-cream text-charcoal-ink">
      {/* Section 1: Animated Brand Intro */}
      <Preloader />

      {/* Section 2: Floating Navigation Bar */}
      <Navbar onOpenOrderModal={openOrderModal} />

      <main ref={mainRef}>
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

        {/* Wave 3: Sections 11–14 */}
        <GallerySection />
        <ReviewsSection />
        <InstagramSection />
        <LocationContactSection />
      </main>

      {/* Section 15: Grand Finale Footer */}
      <FooterSection onOpenOrderModal={openOrderModal} />

      <OrderModal isOpen={isOrderOpen} onClose={closeOrderModal} />
    </div>
  );
}
