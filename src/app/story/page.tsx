"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, HeartHandshake, Sparkles, UtensilsCrossed } from "lucide-react";
import { brandData } from "@/lib/brandData";
import { Navbar } from "@/components/sections/Navbar";
import { FooterSection } from "@/components/sections/FooterSection";
import { OrderModal } from "@/components/ui/OrderModal";
import { FloatingActionStack } from "@/components/ui/FloatingActionStack";
import { PunjabiBadge } from "@/components/ui/PunjabiBadge";
import { ChatkareButton } from "@/components/ui/ChatkareButton";
import { useTheme } from "@/components/ui/ThemeProvider";

const STORY_CHAPTERS = [
  {
    number: "01",
    title: "CHATPATA SOUL",
    gurmukhi: "ਚਟਪਟਾ ਸਵਾਦ",
    icon: Sparkles,
    copy: "Tangy, zesty, and unapologetically bold. Every spice blend is mixed fresh to wake up your taste buds from the very first crunch.",
  },
  {
    number: "02",
    title: "PUNJABI WARMTH",
    gurmukhi: "ਦਿਲੋਂ ਸਵਾਗਤ",
    icon: HeartHandshake,
    copy: "Hospitality that feels like family. Whether you drop by Kharar with friends or order home, you are always welcomed with an Oye Hoye!",
  },
  {
    number: "03",
    title: "FEAST TOGETHER",
    gurmukhi: "ਮਿਲ ਕੇ ਖਾਓ",
    icon: UtensilsCrossed,
    copy: "Street-style favourites, sizzling tandoori platters, and sweet lassi cheers—crafted for sharing loud laughs and second helpings.",
  },
] as const;

export default function StoryPage() {
  const { theme } = useTheme();
  const isNight = theme === "night";

  const [isOrderOpen, setIsOrderOpen] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [inView, setInView] = useState(true);

  const bgRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  }, []);

  useEffect(() => {
    const el = bgRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reducedMotion || !inView) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  }, [inView, reducedMotion]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-warm-cream pb-24 text-charcoal-ink">
      <Navbar onOpenOrderModal={() => setIsOrderOpen(true)} />

      <main className="relative overflow-x-hidden">
        {/* Looping Background Video Stage */}
        <section className="relative min-h-[82vh] overflow-hidden py-14 sm:py-20">
          <div
            ref={bgRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            {/* Seamless Photo Fallback */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/media/feast-ai.webp"
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover contrast-110 saturate-125"
            />

            {/* Distinct Looping Video (/media/chatkara-reel-4.mp4) */}
            {!reducedMotion && !videoFailed && (
              <video
                ref={videoRef}
                src="/media/chatkara-reel-4.mp4"
                poster="/media/feast-ai.webp"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                onError={() => setVideoFailed(true)}
                className="relative z-[1] h-full w-full object-cover contrast-110 saturate-125"
              />
            )}

            {/* Balanced Readability Scrim (zero milky blur wash) */}
            <div
              className={`absolute inset-0 z-[2] transition-colors duration-300 ${
                isNight
                  ? "bg-gradient-to-b from-[#14110F]/92 via-[#14110F]/82 to-[#14110F]/95"
                  : "bg-gradient-to-b from-[#F7F1E3]/92 via-[#F7F1E3]/84 to-[#F7F1E3]/95"
              }`}
            />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-charcoal-ink bg-pure-white px-4 py-2 font-mono text-xs font-bold uppercase text-charcoal-ink shadow-[3px_3px_0px_var(--card-shadow)] transition-transform hover:-translate-x-[1px] hover:-translate-y-[1px]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Home
            </Link>

            <div className="mt-8 max-w-3xl space-y-4">
              <PunjabiBadge variant="yellow" tilt="left">
                OUR STORY • {brandData.name}
              </PunjabiBadge>

              <h1 className="font-display text-4xl font-extrabold leading-[0.98] tracking-tight text-charcoal-ink sm:text-6xl">
                Jithe Swaad,{" "}
                <span className="font-editorial italic text-chatkare-red">
                  Othe Chatkare!
                </span>
              </h1>

              <p className="font-gurmukhi text-2xl font-bold text-chatkare-red">
                ਜਿੱਥੇ ਸਵਾਦ, ਉੱਥੇ ਚਟਕਾਰੇ!
              </p>

              <p className="text-base font-semibold leading-relaxed text-charcoal-ink/85 sm:text-lg">
                Rooted in Kharar, Punjab ({brandData.address}) and led by{" "}
                <span className="font-bold">{brandData.owners.join(" & ")}</span>,{" "}
                {brandData.name} brings together bold Punjabi street-food energy,
                pure veg dishes, and warm hospitality every day from{" "}
                <span className="font-mono font-bold">
                  {brandData.openingHours}
                </span>
                .
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 items-stretch gap-5 md:grid-cols-3">
              {STORY_CHAPTERS.map((chapter) => {
                const Icon = chapter.icon;
                return (
                  <article
                    key={chapter.number}
                    className={`flex flex-col justify-between rounded-[20px] border p-6 sm:p-7 ${
                      isNight
                        ? "bg-[#1E1916]/95 border-amber-500/25 text-stone-200"
                        : "bg-pure-white/95 border-charcoal-ink/15 text-charcoal-ink"
                    } shadow-[0_18px_44px_-18px_rgba(28,25,23,0.18)]`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold uppercase tracking-widest text-chatkare-red">
                          {chapter.number}
                        </span>
                        <Icon className="h-5 w-5 text-masala-orange" />
                      </div>

                      <h2 className="mt-4 font-display text-xl font-extrabold uppercase">
                        {chapter.title}
                      </h2>
                      <p className="mt-1 font-gurmukhi text-base font-extrabold text-chatkare-red">
                        {chapter.gurmukhi}
                      </p>
                      <p className="mt-3 text-sm sm:text-base font-medium leading-relaxed opacity-85">
                        {chapter.copy}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <ChatkareButton
                variant="red"
                size="lg"
                onClick={() => setIsOrderOpen(true)}
              >
                Order Now
              </ChatkareButton>
              <ChatkareButton
                variant="yellow"
                size="lg"
                href={brandData.links.whatsapp}
                external
              >
                WhatsApp Order
              </ChatkareButton>
            </div>
          </div>
        </section>
      </main>

      <FooterSection onOpenOrderModal={() => setIsOrderOpen(true)} />
      <OrderModal isOpen={isOrderOpen} onClose={() => setIsOrderOpen(false)} />
      <FloatingActionStack />
    </div>
  );
}
