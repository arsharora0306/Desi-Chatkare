export type FoodArtSlug =
  | "golgappe"
  | "amritsari-kulcha"
  | "chole-bhature"
  | "paneer-tikka"
  | "dal-makhani"
  | "mango-lassi";

export interface FoodArtAsset {
  readonly slug: FoodArtSlug;
  readonly src: `/food-art/${FoodArtSlug}.webp`;
  readonly title: string;
  readonly gurmukhi: string;
  readonly alt: string;
  readonly caption: string;
}

/**
 * Manifest mapping the 6 signature illustrative brand visuals to `/food-art/<slug>.webp`.
 * When `.webp` files are absent, UI components gracefully fall back to bespoke SVG pop-art.
 */
export const foodArtManifest: Record<FoodArtSlug, FoodArtAsset> = {
  golgappe: {
    slug: "golgappe",
    src: "/food-art/golgappe.webp",
    title: "Golgappa Splash",
    gurmukhi: "ਗੋਲ ਗੱਪੇ",
    alt: "Illustrative pop-art brand visual of crispy Golgappa puris with mint and tamarind water",
    caption: "Crisp puris & tangy mint-tamarind zing",
  },
  "amritsari-kulcha": {
    slug: "amritsari-kulcha",
    src: "/food-art/amritsari-kulcha.webp",
    title: "Amritsari Kulcha & Butter",
    gurmukhi: "ਅੰਮ੍ਰਿਤਸਰੀ ਕੁਲਚਾ",
    alt: "Illustrative pop-art brand visual of flaky Amritsari Kulcha topped with butter",
    caption: "Flaky tandoor crunch with generous makkhan",
  },
  "chole-bhature": {
    slug: "chole-bhature",
    src: "/food-art/chole-bhature.webp",
    title: "Chole Bhature Feast",
    gurmukhi: "ਛੋਲੇ ਭਟੂਰੇ",
    alt: "Illustrative pop-art brand visual of golden puffed Bhature and spiced Chole",
    caption: "Golden puffed bhature & rich pindi chole",
  },
  "paneer-tikka": {
    slug: "paneer-tikka",
    src: "/food-art/paneer-tikka.webp",
    title: "Smoky Paneer Tikka",
    gurmukhi: "ਪਨੀਰ ਟਿੱਕਾ",
    alt: "Illustrative pop-art brand visual of char-kissed Paneer Tikka skewers",
    caption: "Char-kissed skewers with fiery masala rub",
  },
  "dal-makhani": {
    slug: "dal-makhani",
    src: "/food-art/dal-makhani.webp",
    title: "Makkhan Dal Bowl",
    gurmukhi: "ਦਾਲ ਮੱਖਣੀ",
    alt: "Illustrative pop-art brand visual of rich Dal Makhani finished with butter",
    caption: "Slow-simmered lentils & velvety makkhan",
  },
  "mango-lassi": {
    slug: "mango-lassi",
    src: "/food-art/mango-lassi.webp",
    title: "Mango & Lassi Vibe",
    gurmukhi: "ਠੰਡੀ ਲੱਸੀ",
    alt: "Illustrative pop-art brand visual of chilled Mango Lassi in a tall glass",
    caption: "Chilled creamy swirls to cool the heat",
  },
} as const;
