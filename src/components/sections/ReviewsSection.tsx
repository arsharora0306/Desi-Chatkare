import { ExternalLink, MessageSquareHeart } from "lucide-react";
import { brandData } from "@/lib/brandData";
import { ChatkareButton } from "@/components/ui/ChatkareButton";
import { PunjabiBadge } from "@/components/ui/PunjabiBadge";

/**
 * Section 12 — Customer Review Section.
 * Invites visitors to read real customer reviews and order directly on Zomato & Swiggy
 * without fabricating any reviews, quotes, or star ratings.
 */
export function ReviewsSection() {
  return (
    <section className="relative border-t-[3px] border-charcoal-ink bg-charcoal-ink py-16 sm:py-24 text-warm-cream">
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
        <div className="pop-card-lg rounded-[2rem] border-warm-cream bg-warm-cream p-8 text-center text-charcoal-ink sm:p-12">
          <div className="flex justify-center">
            <PunjabiBadge
              variant="red"
              tilt="left"
              icon={<MessageSquareHeart className="h-4 w-4" />}
            >
              REAL GUEST LOVE • SWAAD AA GAYA!
            </PunjabiBadge>
          </div>

          <h2 className="mt-5 font-display text-3xl font-extrabold uppercase leading-none tracking-tight text-charcoal-ink sm:text-5xl">
            SEE WHAT FOODIES SAY ON ZOMATO &amp; SWIGGY
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base font-semibold leading-relaxed text-charcoal-ink/80 sm:text-lg">
            We let real diners speak for our food. Check out authentic guest
            reviews, ratings, and live delivery availability directly on our
            official Zomato and Swiggy pages.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <ChatkareButton
              href={brandData.links.zomato}
              external
              variant="red"
              size="lg"
              icon={<ExternalLink className="h-5 w-5" />}
            >
              Read Reviews on Zomato
            </ChatkareButton>

            <ChatkareButton
              href={brandData.links.swiggy}
              external
              variant="orange"
              size="lg"
              icon={<ExternalLink className="h-5 w-5" />}
            >
              Explore on Swiggy
            </ChatkareButton>
          </div>
        </div>
      </div>
    </section>
  );
}
