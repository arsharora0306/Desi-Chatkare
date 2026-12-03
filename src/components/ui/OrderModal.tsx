"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ExternalLink, Phone, Clock, X } from "lucide-react";
import { brandAssets, brandData } from "@/lib/brandData";
import { ChatkareButton } from "./ChatkareButton";
import { PunjabiBadge } from "./PunjabiBadge";

export interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Accessible pop-art modal triggered by "Order Now" CTAs.
 * Displays the circular logo, warm Punjabi greeting, and direct links to Zomato & Swiggy.
 */
export function OrderModal({ isOpen, onClose }: OrderModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-charcoal-ink/70 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: "spring", stiffness: 380, damping: 26 }}
            className="pop-card-lg relative z-10 w-full max-w-md bg-warm-cream p-6 sm:p-8 text-center"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close order modal"
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-charcoal-ink bg-pure-white text-charcoal-ink shadow-[3px_3px_0px_#1A1A1A] transition-transform hover:-translate-x-[1px] hover:-translate-y-[1px] cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mango-yellow/60"
            >
              <X className="h-5 w-5" strokeWidth={2.5} />
            </button>

            <div className="mx-auto mb-4 flex flex-col items-center gap-3">
              <div className="relative h-24 w-24 overflow-hidden rounded-full border-[1.5px] border-charcoal-ink bg-pure-white shadow-[4px_4px_0px_#1A1A1A]">
                <Image
                  src={brandAssets.circularLogo}
                  alt={`${brandData.name} circular logo`}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>

              <PunjabiBadge variant="yellow" tilt="left">
                ਜੀ ਆਇਆਂ ਨੂੰ! • OYE HOYE!
              </PunjabiBadge>
            </div>

            <h2
              id="order-modal-title"
              className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-charcoal-ink"
            >
              Order {brandData.name}
            </h2>

            <p className="mt-2 text-sm sm:text-base font-medium text-charcoal-ink/80">
              Chakh Lo Ji! Choose your favourite delivery partner for fresh,
              fiery Punjabi street food straight to your door.
            </p>

            <div className="mt-6 flex flex-col gap-3.5">
              <ChatkareButton
                href={brandData.links.zomato}
                external
                variant="red"
                size="lg"
                icon={<ExternalLink className="h-5 w-5" />}
                className="w-full"
              >
                Order on Zomato
              </ChatkareButton>

              <ChatkareButton
                href={brandData.links.swiggy}
                external
                variant="orange"
                size="lg"
                icon={<ExternalLink className="h-5 w-5" />}
                className="w-full"
              >
                Order on Swiggy
              </ChatkareButton>

              <ChatkareButton
                href={brandData.links.whatsapp}
                external
                variant="yellow"
                size="lg"
                icon={<ExternalLink className="h-5 w-5" />}
                className="w-full"
              >
                Order on WhatsApp
              </ChatkareButton>
            </div>

            <div className="mt-6 flex flex-col items-center gap-1.5 border-t border-charcoal-ink/15 pt-4 font-mono text-xs sm:text-sm font-semibold text-charcoal-ink/80">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-chatkare-red" />
                Open Daily: {brandData.openingHours}
              </span>
              <a
                href={brandData.phoneHref}
                className="inline-flex items-center gap-1.5 underline decoration-2 underline-offset-2 hover:text-chatkare-red"
              >
                <Phone className="h-4 w-4 text-masala-orange" />
                {brandData.phone}
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
