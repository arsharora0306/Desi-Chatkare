"use client";

import { useState } from "react";
import Image from "next/image";
import { foodArtManifest, type FoodArtSlug } from "@/lib/foodArtAssets";

export interface FoodArtVisualProps {
  slug: FoodArtSlug;
  className?: string;
  sizes?: string;
}

function FallbackSvg({ slug }: { slug: FoodArtSlug }) {
  switch (slug) {
    case "golgappe":
      return (
        <svg viewBox="0 0 220 180" className="h-full w-full" aria-hidden="true">
          <circle cx="110" cy="90" r="76" fill="#FFB800" stroke="#181412" strokeWidth="4" />
          <path d="M40 120 Q110 158 180 120" fill="none" stroke="#E62E2D" strokeWidth="6" strokeLinecap="round" />
          <circle cx="78" cy="98" r="28" fill="#FF6B00" stroke="#181412" strokeWidth="4" />
          <circle cx="142" cy="98" r="28" fill="#FF6B00" stroke="#181412" strokeWidth="4" />
          <circle cx="110" cy="64" r="30" fill="#E62E2D" stroke="#181412" strokeWidth="4" />
          <circle cx="110" cy="64" r="10" fill="#FFF8EB" stroke="#181412" strokeWidth="3" />
        </svg>
      );
    case "amritsari-kulcha":
      return (
        <svg viewBox="0 0 140 110" className="h-full w-full" aria-hidden="true">
          <ellipse cx="70" cy="60" rx="52" ry="34" fill="#FFB800" stroke="#181412" strokeWidth="3.5" />
          <ellipse cx="70" cy="57" rx="38" ry="22" fill="#FFF8EB" stroke="#181412" strokeWidth="2.5" strokeDasharray="6 4" />
          <rect x="56" y="47" width="28" height="18" rx="4" fill="#FF6B00" stroke="#181412" strokeWidth="2.5" />
        </svg>
      );
    case "chole-bhature":
      return (
        <svg viewBox="0 0 140 110" className="h-full w-full" aria-hidden="true">
          <ellipse cx="52" cy="56" rx="34" ry="24" fill="#FFB800" stroke="#181412" strokeWidth="3.5" />
          <path d="M68 58 C68 84 122 84 122 58 Z" fill="#E62E2D" stroke="#181412" strokeWidth="3.5" />
          <ellipse cx="95" cy="58" rx="27" ry="9" fill="#181412" />
        </svg>
      );
    case "paneer-tikka":
      return (
        <svg viewBox="0 0 140 110" className="h-full w-full" aria-hidden="true">
          <line x1="24" y1="88" x2="116" y2="22" stroke="#181412" strokeWidth="5" strokeLinecap="round" />
          <rect x="40" y="54" width="22" height="22" rx="4" transform="rotate(-36 51 65)" fill="#E62E2D" stroke="#181412" strokeWidth="3" />
          <rect x="66" y="36" width="22" height="22" rx="4" transform="rotate(-36 77 47)" fill="#FFB800" stroke="#181412" strokeWidth="3" />
          <rect x="88" y="20" width="18" height="18" rx="4" transform="rotate(-36 97 29)" fill="#FF6B00" stroke="#181412" strokeWidth="3" />
        </svg>
      );
    case "dal-makhani":
      return (
        <svg viewBox="0 0 140 110" className="h-full w-full" aria-hidden="true">
          <path d="M24 56 C24 92 116 92 116 56 Z" fill="#E62E2D" stroke="#181412" strokeWidth="3.5" />
          <ellipse cx="70" cy="56" rx="46" ry="12" fill="#FF6B00" stroke="#181412" strokeWidth="3.5" />
          <rect x="58" y="47" width="24" height="14" rx="4" fill="#FFB800" stroke="#181412" strokeWidth="2.5" />
        </svg>
      );
    case "mango-lassi":
      return (
        <svg viewBox="0 0 140 110" className="h-full w-full" aria-hidden="true">
          <path d="M48 26 L92 26 L84 92 L56 92 Z" fill="#FFF8EB" stroke="#181412" strokeWidth="3.5" strokeLinejoin="round" />
          <ellipse cx="70" cy="26" rx="22" ry="7" fill="#FFB800" stroke="#181412" strokeWidth="3" />
          <path d="M80 24 L98 8" stroke="#E62E2D" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
  }
}

/**
 * Renders `/food-art/<slug>.webp` lazily when present, and gracefully falls back
 * to bespoke pop-art SVG artwork if the `.webp` file is not yet added.
 */
export function FoodArtVisual({
  slug,
  className = "h-32 w-full",
  sizes = "(max-width: 768px) 100vw, 320px",
}: FoodArtVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const asset = foodArtManifest[slug];

  if (imgFailed) {
    return (
      <div
        className={`flex items-center justify-center ${className}`}
        role="img"
        aria-label={asset.alt}
      >
        <FallbackSvg slug={slug} />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={asset.src}
        alt={asset.alt}
        fill
        loading="lazy"
        sizes={sizes}
        onError={() => setImgFailed(true)}
        className="object-contain"
      />
    </div>
  );
}
