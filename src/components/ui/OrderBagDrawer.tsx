"use client";

import { useEffect, useMemo, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ExternalLink,
  Minus,
  Plus,
  Send,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { brandData } from "@/lib/brandData";
import { ChatkareButton } from "@/components/ui/ChatkareButton";
import { PureVegBadge } from "@/components/ui/PureVegBadge";
import { useOrderBag } from "@/components/ui/OrderBagContext";

const WEIGHTED_EASE = [0.22, 1, 0.36, 1] as const;

export function OrderBagDrawer({
  hideTrigger = false,
}: {
  hideTrigger?: boolean;
}) {
  const {
    items,
    isOpen,
    totalItems,
    openBag,
    closeBag,
    increment,
    decrement,
    removeItem,
    clearBag,
  } = useOrderBag();

  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBag();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeBag]);

  const whatsappCheckoutHref = useMemo(() => {
    if (items.length === 0) return brandData.links.whatsapp;
    const lines = items
      .map((i) => `• ${i.name} x${i.quantity}`)
      .join("\n");
    const msg = `Oye Hoye! New Order for Desi Chatkare:\n${lines}\n\nPlease prepare it fresh!`;
    return `https://wa.me/917009281249?text=${encodeURIComponent(msg)}`;
  }, [items]);

  return (
    <>
      {/* Floating Order Bag Trigger (when not hosted in unified stack) */}
      {!hideTrigger && totalItems > 0 && (
        <button
          type="button"
          onClick={openBag}
          aria-label={`Open Order Bag with ${totalItems} items`}
          className="fixed bottom-16 left-4 z-40 inline-flex items-center gap-2 rounded-full border-[1.5px] border-charcoal-ink bg-chatkare-red px-4 py-2.5 font-sans text-xs sm:text-sm font-bold tracking-normal text-white shadow-[4px_4px_0px_var(--card-shadow)] transition-transform hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px_6px_0px_var(--card-shadow)] cursor-pointer sm:bottom-16 sm:left-6"
        >
          <ShoppingBag className="h-4 w-4" />
          <span>Bag ({totalItems})</span>
        </button>
      )}

      <AnimatePresence>
        {isOpen && (
          <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-bag-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeBag}
              className="fixed inset-0 bg-[#1C1917]/70 backdrop-blur-[2px]"
              aria-hidden="true"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.36, ease: WEIGHTED_EASE }}
              className="relative z-10 flex h-full w-full max-w-md flex-col justify-between bg-warm-cream p-6 shadow-2xl border-l border-charcoal-ink/15"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-charcoal-ink/15 pb-4">
                <div>
                  <h2
                    id="order-bag-title"
                    className="font-display text-2xl font-extrabold text-charcoal-ink"
                  >
                    Your Order Bag
                  </h2>
                  <p className="font-mono text-xs font-semibold text-charcoal-ink/70">
                    100% Pure Veg • Freshly Prepared
                  </p>
                </div>

                <button
                  ref={closeRef}
                  type="button"
                  onClick={closeBag}
                  aria-label="Close order bag"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-charcoal-ink bg-pure-white text-charcoal-ink shadow-[2px_2px_0px_var(--card-shadow)] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="my-4 flex-1 space-y-3 overflow-y-auto pr-1">
                {items.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center py-12">
                    <ShoppingBag className="h-10 w-10 text-charcoal-ink/30" />
                    <p className="mt-3 font-display text-lg font-bold text-charcoal-ink">
                      Your bag is empty
                    </p>
                    <p className="mt-1 text-sm font-medium text-charcoal-ink/70">
                      Add dishes or exclusive combos to start your order.
                    </p>
                  </div>
                ) : (
                  items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-[16px] bg-pure-white p-3.5 shadow-sm border border-charcoal-ink/10"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <PureVegBadge />
                          <p className="truncate font-display text-sm font-extrabold text-charcoal-ink">
                            {item.name}
                          </p>
                        </div>
                        {item.gurmukhi && (
                          <p className="mt-0.5 font-gurmukhi text-xs font-bold text-chatkare-red">
                            {item.gurmukhi}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => decrement(item.id)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-charcoal-ink/25 bg-warm-cream text-charcoal-ink cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-5 text-center font-mono text-xs font-bold tabular-nums text-charcoal-ink">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => increment(item.id)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-charcoal-ink/25 bg-warm-cream text-charcoal-ink cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="ml-1 inline-flex h-7 w-7 items-center justify-center rounded-full text-chatkare-red hover:bg-chatkare-red/10 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Footer Checkout */}
              <div className="space-y-3 border-t border-charcoal-ink/15 pt-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-bold uppercase text-charcoal-ink/75">
                    Selected Items
                  </span>
                  <span className="font-mono text-xl font-extrabold tabular-nums text-charcoal-ink">
                    {totalItems}
                  </span>
                </div>

                {items.length > 0 && (
                  <button
                    type="button"
                    onClick={clearBag}
                    className="font-mono text-xs font-bold uppercase text-charcoal-ink/65 underline underline-offset-4 hover:text-chatkare-red cursor-pointer"
                  >
                    Clear Bag
                  </button>
                )}

                <ChatkareButton
                  href={whatsappCheckoutHref}
                  external
                  variant="yellow"
                  size="lg"
                  icon={<Send className="h-4 w-4" />}
                  className="w-full"
                >
                  Order via WhatsApp
                </ChatkareButton>

                <div className="grid grid-cols-2 gap-2.5">
                  <ChatkareButton
                    href={brandData.links.zomato}
                    external
                    variant="red"
                    size="sm"
                    icon={<ExternalLink className="h-3.5 w-3.5" />}
                  >
                    Zomato
                  </ChatkareButton>
                  <ChatkareButton
                    href={brandData.links.swiggy}
                    external
                    variant="orange"
                    size="sm"
                    icon={<ExternalLink className="h-3.5 w-3.5" />}
                  >
                    Swiggy
                  </ChatkareButton>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
