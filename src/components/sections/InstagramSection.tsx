import { ExternalLink } from "lucide-react";

function InstagramIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
import { brandData } from "@/lib/brandData";
import { ChatkareButton } from "@/components/ui/ChatkareButton";
import { PunjabiBadge } from "@/components/ui/PunjabiBadge";
import { AiMediaSlot } from "@/components/ui/AiMediaSlot";
import type { AiMediaSlotId } from "@/lib/aiMediaSlots";

const INSTA_FRAMES: readonly {
  readonly slotId: AiMediaSlotId;
  readonly phrase: string;
  readonly gurmukhi: string;
  readonly caption: string;
  readonly bg: string;
  readonly rotate: string;
}[] = [
  {
    slotId: "samosa-chaat-ai",
    phrase: "KI GAL AA?",
    gurmukhi: "ਕੀ ਗੱਲ ਆ?",
    caption: "Street-food energy straight from Kharar",
    bg: "bg-chatkare-red text-pure-white",
    rotate: "-rotate-2",
  },
  {
    slotId: "kulcha-ai",
    phrase: "OYE HOYE!",
    gurmukhi: "ਓਏ ਹੋਏ!",
    caption: "Fresh chaat, sizzlers & daily chatkara vibes",
    bg: "bg-pure-white text-charcoal-ink",
    rotate: "rotate-2",
  },
  {
    slotId: "feast-ai",
    phrase: "CHAKH LO JI!",
    gurmukhi: "ਚੱਖ ਲਓ ਜੀ!",
    caption: "Tag @desi.chatkare on your foodie clips",
    bg: "bg-masala-orange text-pure-white",
    rotate: "-rotate-1",
  },
] as const;

/**
 * Section 13 — Instagram Section (@desi.chatkare).
 * Bright Mango Yellow & Warm Cream showcase with playful pop-art frames.
 */
export function InstagramSection() {
  return (
    <section className="relative border-t border-charcoal-ink/10 bg-gradient-to-b from-mango-yellow/75 to-warm-cream py-16 sm:py-24 halftone-bg">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="pop-card-lg rounded-[2.25rem] bg-warm-cream/95 p-6 sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="space-y-3">
              <PunjabiBadge
                variant="red"
                tilt="left"
                icon={<InstagramIcon className="h-4 w-4" />}
              >
                FOLLOW @DESI.CHATKARE
              </PunjabiBadge>

              <h2 className="font-display text-3xl font-extrabold uppercase leading-none tracking-tight text-charcoal-ink sm:text-5xl">
                JOIN THE CHATKARA CREW ON INSTAGRAM
              </h2>

              <p className="max-w-xl text-base font-semibold text-charcoal-ink/80">
                Catch fresh kitchen moments, festive cravings, and full-desi
                energy on our official Instagram page.
              </p>
            </div>

            <ChatkareButton
              href={brandData.links.instagram}
              external
              variant="dark"
              size="lg"
              icon={<ExternalLink className="h-5 w-5" />}
            >
              Follow @desi.chatkare
            </ChatkareButton>
          </div>

          {/* Playful Pop-Art Polaroid Frames */}
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {INSTA_FRAMES.map((frame, index) => (
              <div
                key={frame.phrase}
                data-scroll-object
                data-scroll-speed={index % 2 === 0 ? "-14" : "-22"}
                data-scroll-rotate={index % 2 === 0 ? "2" : "-2"}
                className={`pop-card flex flex-col justify-between rounded-3xl p-6 transition-transform hover:rotate-0 ${frame.bg} ${frame.rotate}`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs font-extrabold uppercase tracking-widest opacity-80">
                    @desi.chatkare
                  </span>
                  <InstagramIcon className="h-5 w-5" />
                </div>

                <div className="my-4">
                  <AiMediaSlot slotId={frame.slotId} className="h-44 w-full" />
                </div>

                <div className="mb-3">
                  <p className="font-gurmukhi text-xl font-extrabold">
                    {frame.gurmukhi}
                  </p>
                  <p className="mt-0.5 font-display text-2xl font-extrabold uppercase leading-none">
                    {frame.phrase}
                  </p>
                </div>

                <p className="text-sm font-semibold opacity-90">
                  {frame.caption}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
