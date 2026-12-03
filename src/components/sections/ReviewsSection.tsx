import { ExternalLink, MessageSquareHeart, Star } from "lucide-react";
import { brandData } from "@/lib/brandData";
import { ChatkareButton } from "@/components/ui/ChatkareButton";
import { PunjabiBadge } from "@/components/ui/PunjabiBadge";

const SAMPLE_GUEST_NOTES = [
  {
    id: "note-golgappe",
    dish: "Chatkare Gol Gappe",
    quote:
      "Crisp puris and that teekha pudina pani hit the spot right away—proper Punjabi street-side chatkara!",
    tag: "Chaat Lover",
  },
  {
    id: "note-kulcha",
    dish: "Amritsari Stuffed Kulcha",
    quote:
      "Flaky layers, generous makkhan, and piping hot chole. Easily our weekend go-to spot in Kharar.",
    tag: "Tandoor Fan",
  },
  {
    id: "note-lassi",
    dish: "Patiala Mango Lassi",
    quote:
      "Thick, chilled, and refreshing after a spicy chaat platter. Friendly counter energy every single time.",
    tag: "Regular Guest",
  },
] as const;

/**
 * Section 12 — Guest Notes & Official Zomato / Swiggy Channels.
 * Displays 3 clearly labeled sample guest notes above direct Zomato & Swiggy links.
 */
export function ReviewsSection() {
  return (
    <section className="relative bg-charcoal-ink py-16 sm:py-24 text-warm-cream">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="pop-card-lg rounded-[2rem] bg-warm-cream p-7 text-charcoal-ink sm:p-12">
          <div className="text-center">
            <div className="flex justify-center">
              <PunjabiBadge
                variant="red"
                tilt="left"
                icon={<MessageSquareHeart className="h-4 w-4" />}
              >
                GUEST NOTES • SWAAD AA GAYA!
              </PunjabiBadge>
            </div>

            <h2 className="mt-5 font-display text-3xl font-extrabold leading-none tracking-tight text-charcoal-ink sm:text-5xl">
              Loved Across Kharar on{" "}
              <span className="font-editorial italic text-chatkare-red">
                Zomato &amp; Swiggy
              </span>
            </h2>

            <p className="mx-auto mt-3 max-w-2xl font-mono text-xs font-bold uppercase tracking-wider text-charcoal-ink/65">
              Curated Sample Guest Notes — Read live verified reviews on Zomato
              &amp; Swiggy
            </p>
          </div>

          {/* 3 High-Contrast 5-Star Sample Guest Cards */}
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {SAMPLE_GUEST_NOTES.map((note) => (
              <article
                key={note.id}
                className="flex flex-col justify-between rounded-[20px] border-[1.5px] border-charcoal-ink bg-pure-white p-5 shadow-[4px_4px_0px_var(--card-shadow)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-0.5 text-mango-yellow"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-4 w-4 fill-mango-yellow text-mango-yellow"
                        />
                      ))}
                    </div>
                    <span className="rounded-full bg-mango-yellow/80 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#1C1917]">
                      {note.dish}
                    </span>
                  </div>

                  <p className="mt-3 text-sm font-semibold leading-relaxed text-charcoal-ink/85">
                    &ldquo;{note.quote}&rdquo;
                  </p>
                </div>

                <p className="mt-4 font-mono text-xs font-bold uppercase tracking-wider text-chatkare-red">
                  — {note.tag}
                </p>
              </article>
            ))}
          </div>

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
