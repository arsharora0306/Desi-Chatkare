export type AiMediaSlotId =
  | "golgappe-ai"
  | "kulcha-ai"
  | "chole-ai"
  | "feast-ai"
  | "chatkara-reel-1"
  | "chatkara-reel-2";

export type AiMediaKind = "image" | "video";

export interface AiMediaSlotConfig {
  readonly id: AiMediaSlotId;
  readonly kind: AiMediaKind;
  readonly src: string;
  readonly title: string;
  readonly gurmukhi: string;
  readonly alt: string;
  readonly subtitle: string;
  readonly accentBg: string;
}

/**
 * Manifest for verified AI-generated food images (`/media/*.webp`) and looping AI reels (`/media/*.mp4`)
 * present in `public/media/`. `AiMediaSlot` renders a stylized fallback if any asset fails to load.
 */
export const aiMediaSlots: Record<AiMediaSlotId, AiMediaSlotConfig> = {
  "golgappe-ai": {
    id: "golgappe-ai",
    kind: "image",
    src: "/media/golgappe-ai.webp",
    title: "Golgappa Splash",
    gurmukhi: "ਗੋਲ ਗੱਪੇ",
    alt: "Illustrative AI brand visual of crispy Golgappa puris with mint-tamarind water",
    subtitle: "Crisp puris & tangy mint-tamarind zing",
    accentBg: "bg-mango-yellow/35",
  },
  "kulcha-ai": {
    id: "kulcha-ai",
    kind: "image",
    src: "/media/kulcha-ai.webp",
    title: "Amritsari Kulcha & Butter",
    gurmukhi: "ਅੰਮ੍ਰਿਤਸਰੀ ਕੁਲਚਾ",
    alt: "Illustrative AI brand visual of flaky Amritsari Kulcha topped with butter",
    subtitle: "Flaky tandoor crunch with generous makkhan",
    accentBg: "bg-chatkare-red/15",
  },
  "chole-ai": {
    id: "chole-ai",
    kind: "image",
    src: "/media/chole-ai.webp",
    title: "Chole Bhature Feast",
    gurmukhi: "ਛੋਲੇ ਭਟੂਰੇ",
    alt: "Illustrative AI brand visual of golden puffed Bhature and spiced Chole",
    subtitle: "Golden puffed bhature & rich pindi chole",
    accentBg: "bg-warm-cream",
  },
  "feast-ai": {
    id: "feast-ai",
    kind: "image",
    src: "/media/feast-ai.webp",
    title: "Grand Chatkara Feast",
    gurmukhi: "ਸਪੈਸ਼ਲ ਥਾਲੀ",
    alt: "Illustrative AI brand visual of a vibrant Punjabi street-food feast platter",
    subtitle: "Shareable street-food platter packed with desi punch",
    accentBg: "bg-masala-orange/20",
  },
  "chatkara-reel-1": {
    id: "chatkara-reel-1",
    kind: "video",
    src: "/media/chatkara-reel-1.mp4",
    title: "Chatkara Sizzle Reel",
    gurmukhi: "ਤੰਦੂਰੀ ਰੌਣਕ",
    alt: "Illustrative looping AI reel of sizzling Punjabi street food",
    subtitle: "Looping AI showcase reel — sizzling street-food energy",
    accentBg: "bg-chatkare-red text-pure-white",
  },
  "chatkara-reel-2": {
    id: "chatkara-reel-2",
    kind: "video",
    src: "/media/chatkara-reel-2.mp4",
    title: "Desi Chaat Splash Reel",
    gurmukhi: "ਓਏ ਹੋਏ! ਸਵਾਦ",
    alt: "Illustrative looping AI reel of tangy Punjabi chaat",
    subtitle: "Looping AI showcase reel — tangy chutney & crunch",
    accentBg: "bg-masala-orange text-pure-white",
  },
} as const;
