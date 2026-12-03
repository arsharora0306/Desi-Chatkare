"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { brandData } from "@/lib/brandData";
import { PunjabiBadge } from "@/components/ui/PunjabiBadge";

interface OwnerProfile {
  readonly name: string;
  readonly initials: string;
  readonly imageSrc: string;
  readonly accentBg: string;
  readonly cardTint: string;
}

const OWNER_PROFILES: readonly OwnerProfile[] = [
  {
    name: brandData.owners[0],
    initials: "DW",
    imageSrc: "/media/dikshant.jpeg",
    accentBg: "bg-mango-yellow text-[#1C1917]",
    cardTint: "bg-warm-cream",
  },
  {
    name: brandData.owners[1],
    initials: "HP",
    imageSrc: "/media/himanshu.jpeg",
    accentBg: "bg-chatkare-red text-white",
    cardTint: "bg-pure-white",
  },
] as const;

/**
 * Section 9 — Scene 5: The People Behind the Brand.
 * Displays founder portraits (`/media/dikshant.jpeg`, `/media/himanshu.jpeg`)
 * inside `aspect-[4/5]` frames with `object-cover object-top` and DW/HP fallback.
 */
export function OwnersSection() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="founders"
      className="scroll-mt-28 relative bg-pure-white py-16 sm:py-24 halftone-bg"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <PunjabiBadge variant="orange" tilt="right">
            THE PEOPLE BEHIND THE BRAND
          </PunjabiBadge>

          <h2 className="mt-4 font-display text-3xl font-extrabold leading-none tracking-tight text-charcoal-ink sm:text-5xl">
            Meet the{" "}
            <span className="font-editorial italic text-chatkare-red">
              Owners
            </span>
          </h2>

          <p className="mt-3 font-gurmukhi text-xl font-extrabold text-chatkare-red">
            ਜੀ ਆਇਆਂ ਨੂੰ • {brandData.name}
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl gap-8 sm:grid-cols-2">
          {OWNER_PROFILES.map((owner, index) => {
            const hasFailed = Boolean(failedImages[owner.name]);

            return (
              <motion.article
                key={owner.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className={`pop-card-lg flex flex-col items-center p-6 sm:p-8 text-center ${owner.cardTint}`}
              >
                <div className="relative aspect-[4/5] w-full max-w-[280px] overflow-hidden rounded-[20px] border-[1.5px] border-charcoal-ink bg-warm-cream shadow-[4px_4px_0px_var(--card-shadow)]">
                  {!hasFailed ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={owner.imageSrc}
                      alt={`${owner.name} — Owner of ${brandData.name}`}
                      loading="lazy"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [owner.name]: true,
                        }))
                      }
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <div
                        className={`flex h-24 w-24 items-center justify-center rounded-full border-[1.5px] border-charcoal-ink font-display text-3xl font-extrabold shadow-md ${owner.accentBg}`}
                      >
                        {owner.initials}
                      </div>
                    </div>
                  )}
                </div>

                <span className="mt-6 rounded-full bg-mango-yellow/80 px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-widest text-[#1C1917]">
                  Owner • {brandData.name}
                </span>

                <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-charcoal-ink sm:text-3xl">
                  {owner.name}
                </h3>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
