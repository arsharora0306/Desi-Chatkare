export type AiMediaSlotId =
  | "golgappe-ai"
  | "kulcha-ai"
  | "chole-ai"
  | "feast-ai"
  | "paneer-tikka-ai"
  | "dal-makhani-ai"
  | "mango-lassi-ai"
  | "samosa-chaat-ai"
  | "chatkara-reel-1"
  | "chatkara-reel-2"
  | "chatkara-reel-3"
  | "chatkara-reel-4";

export type AiMediaKind = "image" | "video";

export interface AiMediaSlotConfig {
  readonly id: AiMediaSlotId;
  readonly kind: AiMediaKind;
  readonly src: string;
  readonly poster?: string;
  readonly title: string;
  readonly gurmukhi: string;
  readonly alt: string;
  readonly subtitle: string;
  readonly accentBg: string;
}

/**
 * Manifest mapping all 12 verified food images and looping reels in `public/media/`.
 */
export const aiMediaSlots: Record<AiMediaSlotId, AiMediaSlotConfig> = {
  "golgappe-ai": {
    id: "golgappe-ai",
    kind: "image",
    src: "/media/golgappe-ai.webp",
    title: "Chatkare Gol Gappe",
    gurmukhi: "ਗੋਲ ਗੱਪੇ",
    alt: "Crispy Golgappa puris served with tangy mint and tamarind water at Desi Chatkare",
    subtitle: "Crisp puris & tangy mint-tamarind zing",
    accentBg: "bg-mango-yellow/25",
  },
  "kulcha-ai": {
    id: "kulcha-ai",
    kind: "image",
    src: "/media/kulcha-ai.webp",
    title: "Amritsari Kulcha & Butter",
    gurmukhi: "ਅੰਮ੍ਰਿਤਸਰੀ ਕੁਲਚਾ",
    alt: "Flaky tandoor-baked Amritsari Kulcha topped with butter",
    subtitle: "Flaky tandoor crunch with generous makkhan",
    accentBg: "bg-chatkare-red/10",
  },
  "chole-ai": {
    id: "chole-ai",
    kind: "image",
    src: "/media/chole-ai.webp",
    title: "Punjabi Chole Bhature",
    gurmukhi: "ਛੋਲੇ ਭਟੂਰੇ",
    alt: "Golden puffed Bhature paired with rich spiced Pindi Chole",
    subtitle: "Golden puffed bhature & rich pindi chole",
    accentBg: "bg-warm-cream",
  },
  "feast-ai": {
    id: "feast-ai",
    kind: "image",
    src: "/media/feast-ai.webp",
    title: "Grand Chatkara Feast",
    gurmukhi: "ਸਪੈਸ਼ਲ ਥਾਲੀ",
    alt: "Vibrant Punjabi street-food feast platter from Desi Chatkare",
    subtitle: "Shareable street-food platter packed with desi punch",
    accentBg: "bg-masala-orange/15",
  },
  "paneer-tikka-ai": {
    id: "paneer-tikka-ai",
    kind: "image",
    src: "/media/paneer-tikka-ai.jpg",
    title: "Smoky Paneer Tikka",
    gurmukhi: "ਪਨੀਰ ਟਿੱਕਾ",
    alt: "Char-kissed Paneer Tikka skewers marinated in bold spices",
    subtitle: "Char-kissed skewers with roasted masala rub",
    accentBg: "bg-chatkare-red/10",
  },
  "dal-makhani-ai": {
    id: "dal-makhani-ai",
    kind: "image",
    src: "/media/dal-makhani-ai.jpg",
    title: "Dal Makhani",
    gurmukhi: "ਦਾਲ ਮੱਖਣੀ",
    alt: "Creamy slow-simmered Dal Makhani finished with butter",
    subtitle: "Slow-simmered lentils & velvety makkhan",
    accentBg: "bg-masala-orange/15",
  },
  "mango-lassi-ai": {
    id: "mango-lassi-ai",
    kind: "image",
    src: "/media/mango-lassi-ai.webp",
    title: "Patiala Mango Lassi",
    gurmukhi: "ਠੰਡੀ ਲੱਸੀ",
    alt: "Chilled frothy Mango Lassi topped with cardamom",
    subtitle: "Chilled creamy swirls to cool the heat",
    accentBg: "bg-mango-yellow/25",
  },
  "samosa-chaat-ai": {
    id: "samosa-chaat-ai",
    kind: "image",
    src: "/media/samosa-chaat-ai.webp",
    title: "Chatpata Samosa Chaat",
    gurmukhi: "ਸਮੋਸਾ ਚਾਟ",
    alt: "Crispy Samosa Chaat layered with curd, mint and tamarind chutneys",
    subtitle: "Crispy samosa crunch with tangy chutneys & sev",
    accentBg: "bg-mango-yellow/20",
  },
  "chatkara-reel-1": {
    id: "chatkara-reel-1",
    kind: "video",
    src: "/media/chatkara-reel-1.mp4",
    poster: "/media/feast-ai.webp",
    title: "Chatkara Sizzle Clip",
    gurmukhi: "ਤੰਦੂਰੀ ਰੌਣਕ",
    alt: "Sizzling Punjabi street-food kitchen clip",
    subtitle: "Sizzling street-food energy straight from the counter",
    accentBg: "bg-chatkare-red text-pure-white",
  },
  "chatkara-reel-2": {
    id: "chatkara-reel-2",
    kind: "video",
    src: "/media/chatkara-reel-2.mp4",
    poster: "/media/golgappe-ai.webp",
    title: "Desi Chaat Splash",
    gurmukhi: "ਓਏ ਹੋਏ! ਸਵਾਦ",
    alt: "Tangy Punjabi chaat kitchen clip",
    subtitle: "Tangy chutney splashes & crisp street crunch",
    accentBg: "bg-masala-orange text-pure-white",
  },
  "chatkara-reel-3": {
    id: "chatkara-reel-3",
    kind: "video",
    src: "/media/chatkara-reel-3.mp4",
    poster: "/media/paneer-tikka-ai.jpg",
    title: "Tandoor & Masala Fire",
    gurmukhi: "ਪੂਰੀ ਰੌਣਕ",
    alt: "Tandoor flames and Punjabi masala kitchen clip",
    subtitle: "Hot off the tandoor with full chatkara aroma",
    accentBg: "bg-charcoal-ink text-warm-cream",
  },
  "chatkara-reel-4": {
    id: "chatkara-reel-4",
    kind: "video",
    src: "/media/chatkara-reel-4.mp4",
    poster: "/media/kulcha-ai.webp",
    title: "Full Desi Feast Clip",
    gurmukhi: "ਚੱਖ ਲਓ ਜੀ!",
    alt: "Desi Chatkare signature platter kitchen clip",
    subtitle: "Chakh Lo Ji — vibrant plates made for sharing",
    accentBg: "bg-chatkare-red text-pure-white",
  },
} as const;
