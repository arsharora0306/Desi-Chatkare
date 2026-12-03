"use client";

import { useState } from "react";
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  PartyPopper,
  Phone,
} from "lucide-react";
import { brandData } from "@/lib/brandData";
import { ChatkareButton } from "@/components/ui/ChatkareButton";
import { PunjabiBadge } from "@/components/ui/PunjabiBadge";
import { PartyOrderModal } from "@/components/ui/PartyOrderModal";
import { useTheme } from "@/components/ui/ThemeProvider";

const EMBED_MAP_URL = `https://maps.google.com/maps?q=${encodeURIComponent(
  brandData.address,
)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

/**
 * Section 14 — Vintage Indian Postcard Location & Contact (id="visit")
 * with embedded Google Map iframe, copyable phone, and Bulk & Party Orders modal.
 */
export function LocationContactSection() {
  const { theme } = useTheme();
  const [copied, setCopied] = useState(false);
  const [partyOpen, setPartyOpen] = useState(false);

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
      className="scroll-mt-28 relative bg-warm-cream py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <PunjabiBadge variant="yellow" tilt="left">
              VISIT US IN KHARAR • ਆਓ ਜੀ!
            </PunjabiBadge>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-none tracking-tight text-charcoal-ink sm:text-5xl">
              Find{" "}
              <span className="font-editorial italic text-chatkare-red">
                {brandData.name}
              </span>
            </h2>
          </div>
        </div>

        {/* Tactile Vintage Postcard Container */}
        <div className="pop-card-lg relative overflow-hidden bg-[#f8f1df] text-[#1C1917] p-6 sm:p-10">
          {/* Postcard Air-Mail Top Accent Strip */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-2 bg-[repeating-linear-gradient(135deg,#E62E2D_0px,#E62E2D_16px,#F7F1E3_16px,#F7F1E3_26px,#FFB800_26px,#FFB800_42px,#F7F1E3_42px,#F7F1E3_52px)]"
          />

          {/* Vintage Circular Postmark Stamp */}
          <svg
            viewBox="0 0 110 110"
            aria-label="Kharar 140301 Postmark Stamp"
            className="pointer-events-none absolute right-6 top-6 h-20 w-20 -rotate-12 text-chatkare-red/70 sm:h-24 sm:w-24"
          >
            <circle
              cx="55"
              cy="55"
              r="46"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeDasharray="6 3"
            />
            <circle
              cx="55"
              cy="55"
              r="34"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <text
              x="55"
              y="48"
              textAnchor="middle"
              fill="currentColor"
              fontSize="10"
              fontWeight="800"
            >
              KHARAR
            </text>
            <text
              x="55"
              y="64"
              textAnchor="middle"
              fill="currentColor"
              fontSize="11"
              fontWeight="800"
            >
              140301
            </text>
          </svg>

          <div className="mt-2 grid gap-8 lg:grid-cols-12 lg:divide-x lg:divide-dashed lg:divide-[#1C1917]/20">
            {/* Left Side of Postcard: Address, Phone, Hours & Links */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-6 lg:pr-6">
              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-chatkare-red text-white shadow-sm">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#1C1917]/65">
                      Postcard Address
                    </h3>
                    <p className="mt-1 text-base font-bold leading-snug text-[#1C1917] sm:text-lg">
                      {brandData.address}
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-mango-yellow text-[#1C1917] shadow-sm">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#1C1917]/65">
                      Direct Line
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-3">
                      <a
                        href={brandData.phoneHref}
                        className="font-mono text-lg font-bold text-[#1C1917] underline decoration-2 underline-offset-4 hover:text-chatkare-red sm:text-xl"
                      >
                        {brandData.phone}
                      </a>

                      <button
                        type="button"
                        data-cursor="copy"
                        onClick={handleCopyPhone}
                        aria-label="Copy phone number"
                        className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#1C1917] bg-white px-3 py-1 font-mono text-xs font-bold uppercase text-[#1C1917] shadow-[2px_2px_0px_#1C1917] transition-transform hover:-translate-x-[1px] hover:-translate-y-[1px] cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-chatkare-red" />
                            Copied!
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

                {/* Hours + Bulk & Party Orders CTA */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-masala-orange text-white shadow-sm">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#1C1917]/65">
                      Opening Hours
                    </h3>
                    <p className="mt-1 font-mono text-lg font-bold text-[#1C1917] sm:text-xl">
                      {brandData.openingHours}
                    </p>
                    <p className="mt-1 font-mono text-xs font-semibold text-[#1C1917]/75">
                      Open Daily • Call ahead for bulk &amp; party orders
                    </p>

                    <button
                      type="button"
                      onClick={() => setPartyOpen(true)}
                      className="mt-3 inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#1C1917] bg-mango-yellow px-4 py-1.5 font-display text-xs font-extrabold text-[#1C1917] shadow-[3px_3px_0px_#1C1917] transition-transform hover:-translate-x-[1px] hover:-translate-y-[1px] cursor-pointer"
                    >
                      <PartyPopper className="h-3.5 w-3.5 text-chatkare-red" />
                      Book Bulk &amp; Party Order
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 border-t border-dashed border-[#1C1917]/20 pt-5">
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
                <ChatkareButton
                  href={brandData.links.whatsapp}
                  external
                  variant="yellow"
                  size="sm"
                  icon={<ExternalLink className="h-4 w-4" />}
                >
                  WhatsApp Order
                </ChatkareButton>
              </div>
            </div>

            {/* Right Side of Postcard: Embedded Real Google Map */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-6 lg:pl-6">
              <div className="flex items-center justify-between gap-2 pr-16 sm:pr-20">
                <span className="font-gurmukhi text-lg font-extrabold text-chatkare-red">
                  ਖਰੜ, ਪੰਜਾਬ
                </span>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1C1917]/70">
                  Jhungian Rd • Janta Nagar
                </span>
              </div>

              <div className="relative h-64 sm:h-72 w-full overflow-hidden rounded-[18px] border-[1.5px] border-[#1C1917] bg-[#efe2c6] shadow-[4px_4px_0px_#1C1917]">
                <iframe
                  title="Desi Chatkare Kharar Location Map"
                  src={EMBED_MAP_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  style={{
                    filter:
                      theme === "night"
                        ? "invert(90%) hue-rotate(180deg) contrast(0.95)"
                        : "sepia(14%) saturate(1.1)",
                  }}
                  className="h-full w-full border-0"
                />
              </div>

              <ChatkareButton
                href={brandData.links.maps}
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
      </div>

      <PartyOrderModal isOpen={partyOpen} onClose={() => setPartyOpen(false)} />
    </section>
  );
}
