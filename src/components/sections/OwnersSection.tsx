"use client";

import { motion } from "motion/react";
import { brandData } from "@/lib/brandData";
import { PunjabiBadge } from "@/components/ui/PunjabiBadge";

const EMBLEM_STYLES = [
  {
    initials: "DW",
    accentBg: "bg-mango-yellow",
    cardTint: "bg-warm-cream",
  },
  {
    initials: "HP",
    accentBg: "bg-chatkare-red text-pure-white",
    cardTint: "bg-pure-white",
  },
] as const;

/**
 * Section 9 — Scene 5: The People Behind the Brand.
 * Bold typographic & graphic emblem cards introducing the owners by name only.
 */
export function OwnersSection() {
  return (
    <section
      id="founders"
      className="scroll-mt-28 relative border-t-[3px] border-charcoal-ink bg-pure-white py-16 sm:py-24 halftone-bg"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <PunjabiBadge variant="orange" tilt="right">
            THE PEOPLE BEHIND THE BRAND
          </PunjabiBadge>

          <h2 className="mt-4 font-display text-3xl font-extrabold uppercase leading-none tracking-tight text-charcoal-ink sm:text-5xl">
            MEET THE OWNERS
          </h2>

          <p className="mt-3 font-gurmukhi text-xl font-extrabold text-chatkare-red">
            ਜੀ ਆਇਆਂ ਨੂੰ • {brandData.name}
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl gap-8 sm:grid-cols-2">
          {brandData.owners.map((ownerName, index) => {
            const style = EMBLEM_STYLES[index % EMBLEM_STYLES.length];
            return (
              <motion.article
                key={ownerName}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className={`pop-card-lg flex flex-col items-center rounded-3xl p-8 text-center ${style.cardTint}`}
              >
                {/* Graphic Monogram Emblem */}
                <div
                  aria-hidden="true"
                  className={`flex h-24 w-24 items-center justify-center rounded-full border-[3px] border-charcoal-ink font-display text-3xl font-extrabold shadow-[5px_5px_0px_#181412] ${style.accentBg}`}
                >
                  {style.initials}
                </div>

                <span className="mt-6 rounded-full border-2 border-charcoal-ink bg-mango-yellow/35 px-3.5 py-1 font-display text-xs font-extrabold uppercase tracking-widest text-charcoal-ink">
                  Owner • {brandData.name}
                </span>

                <h3 className="mt-4 font-display text-2xl font-extrabold uppercase tracking-tight text-charcoal-ink sm:text-3xl">
                  {ownerName}
                </h3>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
