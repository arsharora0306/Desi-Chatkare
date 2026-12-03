"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Calendar, PartyPopper, Send, Users, Utensils, X } from "lucide-react";
import { ChatkareButton } from "@/components/ui/ChatkareButton";
import { PunjabiBadge } from "@/components/ui/PunjabiBadge";

export interface PartyOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const GUEST_COUNTS = ["15–30 Guests", "30–60 Guests", "60–120 Guests", "120+ Guests"] as const;
const PLATTER_TYPES = [
  "Street Chaat Counter",
  "Tandoori & Kulcha Spread",
  "Full Punjabi Feast",
] as const;

export function PartyOrderModal({ isOpen, onClose }: PartyOrderModalProps) {
  const [eventDate, setEventDate] = useState("");
  const [guestCount, setGuestCount] = useState<string>(GUEST_COUNTS[1]);
  const [platterType, setPlatterType] = useState<string>(PLATTER_TYPES[0]);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  const whatsappPartyHref = useMemo(() => {
    const datePart = eventDate ? ` on ${eventDate}` : "";
    const msg = `Oye Hoye! I would like to inquire about a Bulk & Party Order${datePart} for ${guestCount} (${platterType}) from Desi Chatkare.`;
    return `https://wa.me/917009281249?text=${encodeURIComponent(msg)}`;
  }, [eventDate, guestCount, platterType]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="party-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1C1917]/70 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="pop-card-lg relative z-10 w-full max-w-lg bg-warm-cream p-6 sm:p-8"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close bulk and party order modal"
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-charcoal-ink bg-pure-white text-charcoal-ink shadow-[2px_2px_0px_var(--card-shadow)] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <PunjabiBadge
              variant="yellow"
              tilt="left"
              icon={<PartyPopper className="h-4 w-4 text-chatkare-red" />}
            >
              BULK &amp; PARTY ORDERS
            </PunjabiBadge>

            <h2
              id="party-modal-title"
              className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-charcoal-ink"
            >
              Feasts for Celebrations &amp; Gatherings
            </h2>

            <p className="mt-1.5 text-sm font-medium text-charcoal-ink/80">
              Select your event date, guest count, and preferred platter spread
              to send an instant inquiry on WhatsApp.
            </p>

            <div className="mt-5 space-y-4">
              {/* Date Picker */}
              <div>
                <label
                  htmlFor="party-event-date"
                  className="mb-1.5 flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-charcoal-ink/75"
                >
                  <Calendar className="h-3.5 w-3.5 text-chatkare-red" />
                  Event Date
                </label>
                <input
                  id="party-event-date"
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full rounded-xl border-[1.5px] border-charcoal-ink bg-pure-white px-3.5 py-2.5 font-mono text-sm font-semibold text-charcoal-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mango-yellow/60"
                />
              </div>

              {/* Guest Count */}
              <div>
                <span className="mb-1.5 flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-charcoal-ink/75">
                  <Users className="h-3.5 w-3.5 text-masala-orange" />
                  Guest Count
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {GUEST_COUNTS.map((count) => {
                    const active = guestCount === count;
                    return (
                      <button
                        key={count}
                        type="button"
                        onClick={() => setGuestCount(count)}
                        className={`rounded-full border-[1.5px] border-charcoal-ink px-3 py-2 font-mono text-xs font-bold transition-all cursor-pointer ${
                          active
                            ? "bg-chatkare-red text-white shadow-[2px_2px_0px_var(--card-shadow)]"
                            : "bg-pure-white text-charcoal-ink hover:bg-mango-yellow/30"
                        }`}
                      >
                        {count}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Platter Type */}
              <div>
                <span className="mb-1.5 flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-charcoal-ink/75">
                  <Utensils className="h-3.5 w-3.5 text-chatkare-red" />
                  Platter Style
                </span>
                <div className="flex flex-wrap gap-2">
                  {PLATTER_TYPES.map((type) => {
                    const active = platterType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setPlatterType(type)}
                        className={`rounded-full border-[1.5px] border-charcoal-ink px-3.5 py-2 font-display text-xs font-bold transition-all cursor-pointer ${
                          active
                            ? "bg-mango-yellow text-[#1C1917] shadow-[2px_2px_0px_var(--card-shadow)]"
                            : "bg-pure-white text-charcoal-ink hover:bg-mango-yellow/30"
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-6">
              <ChatkareButton
                href={whatsappPartyHref}
                external
                variant="yellow"
                size="lg"
                icon={<Send className="h-4 w-4" />}
                className="w-full"
              >
                Send Party Inquiry via WhatsApp
              </ChatkareButton>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
