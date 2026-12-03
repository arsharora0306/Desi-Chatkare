"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import {
  animateParallaxElements,
  animateSectionReveals,
} from "@/animations/gsapChoreography";
import { animateScrollObjects2030 } from "@/animations/scrollObjects2030";
import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { StorySection } from "@/components/sections/StorySection";
import { FoodDiscoverySection } from "@/components/sections/FoodDiscoverySection";
import { ChaatLabSection } from "@/components/sections/ChaatLabSection";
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
import { FloatingActionStack } from "@/components/ui/FloatingActionStack";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ScrollCurvedRibbon } from "@/components/ui/ScrollCurvedRibbon";

export default function HomePage() {
  const [isOrderOpen, setIsOrderOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const cleanupReveals = animateSectionReveals(mainRef);
      const cleanupParallax = animateParallaxElements(mainRef);
      const cleanupScrollObjects = animateScrollObjects2030(mainRef);

      return () => {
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
    <div className="min-h-screen overflow-x-hidden bg-warm-cream pb-24 text-charcoal-ink">
      <CustomCursor />
      {/* Floating Navigation Bar */}
      <Navbar onOpenOrderModal={openOrderModal} />

      <main ref={mainRef} className="overflow-x-hidden">
        {/* 1. Landing / Hero */}
        <HeroSection onOpenOrderModal={openOrderModal} />

        {/* 2. Menu (#menu) */}
        <InteractiveMenuSection />
        <SignatureShowcaseSection onOpenOrderModal={openOrderModal} />

        {/* 3. Cravings (#cravings) & Build Your Own Chaat Lab */}
        <FoodDiscoverySection onOpenOrderModal={openOrderModal} />
        <ChaatLabSection />
        <ScrollCurvedRibbon />

        {/* 4. Visit Us (#visit) & Community Showcase */}
        <LocationContactSection />
        <GallerySection />
        <ReviewsSection />
        <InstagramSection />

        {/* 5. Story (#story) */}
        <StorySection />
        <BrandIntroSection />

        {/* 6. Founders (#founders) — right above Footer */}
        <OwnersSection />
        <MascotExperienceSection />
      </main>

      {/* Section 15: Grand Finale Footer */}
      <FooterSection onOpenOrderModal={openOrderModal} />

      <OrderModal isOpen={isOrderOpen} onClose={closeOrderModal} />
      <FloatingActionStack />
    </div>
  );
}
