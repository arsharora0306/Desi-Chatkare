"use client";

import { useState } from "react";
import { Check, Clock, Copy, ExternalLink, MapPin, Phone } from "lucide-react";
import { brandData } from "@/lib/brandData";
import { ChatkareButton } from "@/components/ui/ChatkareButton";
import { PunjabiBadge } from "@/components/ui/PunjabiBadge";

const GOOGLE_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  brandData.address,
)}`;

/**
 * Section 14 — Location and Contact (id="visit").
 * Displays exact verified address, clickable + copyable phone, opening hours,
 * and Kharar location card with Google Maps & Zomato/Swiggy links.
 */
export function LocationContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(brandData.phone);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <section
      id="visit"
      className="scroll-mt-28 relative border-t-[3px] border-charcoal-ink bg-warm-cream py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="mb-10">
          <PunjabiBadge variant="yellow" tilt="left">
            VISIT US IN KHARAR • ਆਓ ਜੀ!
          </PunjabiBadge>
          <h2 className="mt-4 font-display text-3xl font-extrabold uppercase leading-none tracking-tight text-charcoal-ink sm:text-5xl">
            FIND {brandData.name}
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Official Contact Details */}
          <div className="pop-card-lg flex flex-col justify-between gap-6 rounded-3xl bg-pure-white p-6 sm:p-8 lg:col-span-6">
            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-[2.5px] border-charcoal-ink bg-chatkare-red text-pure-white">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-charcoal-ink/70">
                    Address
                  </h3>
                  <p className="mt-1 text-base font-bold leading-snug text-charcoal-ink sm:text-lg">
                    {brandData.address}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-[2.5px] border-charcoal-ink bg-mango-yellow text-charcoal-ink">
                  <Phone className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-charcoal-ink/70">
                    Phone
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-3">
                    <a
                      href={brandData.phoneHref}
                      className="font-display text-lg font-extrabold text-charcoal-ink underline decoration-2 underline-offset-4 hover:text-chatkare-red sm:text-xl"
                    >
                      {brandData.phone}
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      aria-label="Copy phone number"
                      className="inline-flex items-center gap-1.5 rounded-full border-2 border-charcoal-ink bg-warm-cream px-3 py-1 text-xs font-extrabold uppercase text-charcoal-ink transition-colors hover:bg-mango-yellow cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-chatkare-red" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-[2.5px] border-charcoal-ink bg-masala-orange text-pure-white">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-charcoal-ink/70">
                    Opening Hours
                  </h3>
                  <p className="mt-1 font-display text-lg font-extrabold text-charcoal-ink sm:text-xl">
                    {brandData.openingHours}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-charcoal-ink/70">
                    Note: Specific opening days of the week are not confirmed;
                    please call ahead before visiting.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 border-t-2 border-charcoal-ink/10 pt-5">
              <ChatkareButton
                href={brandData.links.zomato}
                external
                variant="red"
                size="sm"
                icon={<ExternalLink className="h-4 w-4" />}
              >
                Order on Zomato
              </ChatkareButton>
              <ChatkareButton
                href={brandData.links.swiggy}
                external
                variant="orange"
                size="sm"
                icon={<ExternalLink className="h-4 w-4" />}
              >
                Order on Swiggy
              </ChatkareButton>
            </div>
          </div>

          {/* Right: Stylized Kharar Location Card + Google Maps Search Link */}
          <div className="pop-card-lg flex flex-col justify-between rounded-3xl bg-mango-yellow/35 p-6 sm:p-8 lg:col-span-6 halftone-bg">
            <div className="flex items-center justify-between">
              <span className="rounded-full border-2 border-charcoal-ink bg-pure-white px-3.5 py-1 font-display text-xs font-extrabold uppercase tracking-wider text-charcoal-ink">
                Kharar • Punjab 140301
              </span>
              <span className="font-gurmukhi text-lg font-extrabold text-chatkare-red">
                ਖਰੜ, ਪੰਜਾਬ
              </span>
            </div>

            {/* Stylized Map Pin Illustration */}
            <div className="my-6 flex flex-col items-center justify-center rounded-2xl border-[3px] border-charcoal-ink bg-pure-white p-8 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border-[3px] border-charcoal-ink bg-chatkare-red text-pure-white shadow-[4px_4px_0px_#181412]">
                <MapPin className="h-8 w-8" />
              </div>
              <p className="mt-4 font-display text-xl font-extrabold uppercase text-charcoal-ink">
                Jhungian Rd • Janta Nagar
              </p>
              <p className="mt-1 text-sm font-semibold text-charcoal-ink/75">
                Shop No. 13, Kharar, Punjab
              </p>
            </div>

            <ChatkareButton
              href={GOOGLE_MAPS_URL}
              external
              variant="dark"
              size="lg"
              icon={<ExternalLink className="h-5 w-5" />}
              className="w-full"
            >
              Open in Google Maps
            </ChatkareButton>
          </div>
        </div>
      </div>
    </section>
  );
}
