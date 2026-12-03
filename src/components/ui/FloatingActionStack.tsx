"use client";

import { useState } from "react";
import { Disc3, ShoppingBag } from "lucide-react";
import { useOrderBag } from "@/components/ui/OrderBagContext";
import { OrderBagDrawer } from "@/components/ui/OrderBagDrawer";
import { ChaklaRouletteModal } from "@/components/ui/ChaklaRouletteModal";

/**
 * Unified bottom-right floating stack for Order Bag and Spin for Craving
 * so controls never overlap each other or collide with page content.
 */
export function FloatingActionStack() {
  const { totalItems, openBag } = useOrderBag();
  const [spinOpen, setSpinOpen] = useState(false);

  return (
    <>
      <div className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-2 sm:gap-2.5 drop-shadow-[0_10px_24px_rgba(28,25,23,0.18)]">
        {totalItems > 0 && (
          <button
            type="button"
            onClick={openBag}
            aria-label={`Open Order Bag with ${totalItems} items`}
            className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-charcoal-ink bg-chatkare-red px-3.5 py-2 sm:px-4 sm:py-2.5 font-sans text-xs sm:text-sm font-bold tracking-normal text-white shadow-[4px_4px_0px_var(--card-shadow)] transition-transform hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px_6px_0px_var(--card-shadow)] cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mango-yellow/60"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Bag ({totalItems})</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => setSpinOpen(true)}
          className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-charcoal-ink bg-mango-yellow px-3.5 py-2 sm:px-4 sm:py-2.5 font-display text-xs sm:text-sm font-extrabold text-[#1C1917] shadow-[4px_4px_0px_var(--card-shadow)] transition-transform hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px_6px_0px_var(--card-shadow)] cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-chatkare-red/50"
        >
          <Disc3 className="h-4 w-4 text-chatkare-red" />
          Spin for Craving
        </button>
      </div>

      <OrderBagDrawer hideTrigger />
      <ChaklaRouletteModal
        hideTrigger
        externalOpen={spinOpen}
        onExternalClose={() => setSpinOpen(false)}
      />
    </>
  );
}
