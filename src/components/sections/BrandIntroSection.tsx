import { PunjabiBadge } from "@/components/ui/PunjabiBadge";
import { brandData } from "@/lib/brandData";

const BRAND_VALUES = [
  {
    code: "01",
    title: "Vibrant Flavours",
    gurmukhi: "ਰੰਗਲਾ ਸਵਾਦ",
    copy: "Bold masala blends, bright chutneys, and unmistakable street-food punch in every serving.",
    accent: "bg-mango-yellow",
  },
  {
    code: "02",
    title: "Welcoming Hospitality",
    gurmukhi: "ਦਿਲੋਂ ਮੇਜ਼ਬਾਨੀ",
    copy: "Every guest is greeted like family—warm, cheerful, and ready for a joyful meal.",
    accent: "bg-chatkare-red text-pure-white",
  },
  {
    code: "03",
    title: "Lively Energy",
    gurmukhi: "ਪੂਰੀ ਰੌਣਕ",
    copy: "From quick evening chaat runs to weekend family feasts, the vibe stays upbeat and full of life.",
    accent: "bg-masala-orange text-pure-white",
  },
] as const;

/**
 * Section 8 — Brand Introduction.
 * High-contrast Warm Cream & Pure White editorial section celebrating the spirit of DESI CHATKARE.
 */
export function BrandIntroSection() {
  return (
    <section className="relative border-t-[3px] border-charcoal-ink bg-warm-cream py-16 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="pop-card-lg relative overflow-hidden rounded-3xl bg-pure-white p-8 sm:p-12">
          {/* Geometric Corner Accents */}
          <div
            aria-hidden="true"
            className="absolute -right-8 -top-8 h-28 w-28 rounded-full border-[3px] border-charcoal-ink bg-mango-yellow/40"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-6 -left-6 h-20 w-20 rotate-12 rounded-2xl border-[3px] border-charcoal-ink bg-chatkare-red/20"
          />

          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-5 lg:col-span-6">
              <PunjabiBadge variant="yellow" tilt="left">
                THE SPIRIT OF {brandData.name}
              </PunjabiBadge>

              <h2 className="font-display text-3xl font-extrabold uppercase leading-[0.96] tracking-tight text-charcoal-ink sm:text-5xl">
                FULL DESI. FULL CHATKARA.
              </h2>

              <p className="font-gurmukhi text-xl font-extrabold text-chatkare-red sm:text-2xl">
                ਜਿੱਥੇ ਸਵਾਦ, ਉੱਥੇ ਚਟਕਾਰੇ!
              </p>

              <p className="text-base font-medium leading-relaxed text-charcoal-ink/85 sm:text-lg">
                {brandData.name} is built around one simple promise: bring
                people together over bold, colourful Punjabi street flavours and
                an atmosphere that makes every visit feel like a celebration.
              </p>
            </div>

            <div className="grid gap-4 lg:col-span-6">
              {BRAND_VALUES.map((item) => (
                <div
                  key={item.code}
                  className="flex items-start gap-4 rounded-2xl border-[2.5px] border-charcoal-ink bg-warm-cream p-4 sm:p-5"
                >
                  <span
                    className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-charcoal-ink font-display text-base font-extrabold ${item.accent}`}
                  >
                    {item.code}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-lg font-extrabold uppercase text-charcoal-ink">
                        {item.title}
                      </h3>
                      <span className="font-gurmukhi text-sm font-bold text-chatkare-red">
                        • {item.gurmukhi}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium leading-relaxed text-charcoal-ink/80">
                      {item.copy}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
