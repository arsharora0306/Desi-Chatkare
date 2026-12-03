import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Fraunces,
  Plus_Jakarta_Sans,
  Space_Grotesk,
  Noto_Sans_Gurmukhi,
} from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { OrderBagProvider } from "@/components/ui/OrderBagContext";
import { brandData } from "@/lib/brandData";

const bricolageGrotesque = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const fraunces = Fraunces({
  variable: "--font-editorial",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  style: ["normal", "italic"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const notoSansGurmukhi = Noto_Sans_Gurmukhi({
  variable: "--font-gurmukhi",
  subsets: ["gurmukhi", "latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "DESI CHATKARE — Full Desi. Full Chatkara. | Kharar, Punjab",
  description:
    "Authentic Punjabi street-food energy in Kharar, Punjab. Crispy Gol Gappe, Amritsari Kulcha, Paneer Tikka, Chole Bhature & Patiala Mango Lassi at Shop No. 13, Jhungian Rd.",
  keywords: [
    "Desi Chatkare",
    "Kharar street food",
    "Punjabi chaat Kharar",
    "Gol Gappe Kharar",
    "Amritsari Kulcha Kharar",
    "Pure Veg Punjabi food",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/brand/logo-circular.png", type: "image/png" },
    ],
    apple: "/brand/logo-circular.png",
  },
  openGraph: {
    title: "DESI CHATKARE — Full Desi. Full Chatkara.",
    description:
      "Authentic Punjabi street food at Shop No. 13, Jhungian Rd, Janta Nagar, Kharar, Punjab 140301.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/brand/logo-circular.png",
        width: 800,
        height: 800,
        alt: "DESI CHATKARE Official Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DESI CHATKARE — Full Desi. Full Chatkara.",
    description:
      "Punjabi street food, chaat & tandoori favourites in Kharar, Punjab.",
    images: ["/brand/logo-circular.png"],
  },
};

const RESTAURANT_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: brandData.name,
  telephone: brandData.phone,
  servesCuisine: ["Punjabi", "Indian Street Food", "Chaat"],
  openingHours: "Mo-Su 11:00-22:00",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Shop No. 13, Jhungian Rd, Janta Nagar",
    addressLocality: "Kharar",
    addressRegion: "Punjab",
    postalCode: "140301",
    addressCountry: "IN",
  },
  sameAs: [
    brandData.links.instagram,
    brandData.links.zomato,
    brandData.links.swiggy,
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricolageGrotesque.variable} ${fraunces.variable} ${plusJakartaSans.variable} ${spaceGrotesk.variable} ${notoSansGurmukhi.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-warm-cream text-charcoal-ink font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(RESTAURANT_JSON_LD),
          }}
        />
        {/* Subtle Fixed SVG Noise Grain Overlay */}
        <div
          aria-hidden="true"
          className="grain-overlay pointer-events-none fixed inset-0 z-[90] opacity-[0.035]"
        />
        <ThemeProvider>
          <OrderBagProvider>
            <SmoothScroll>{children}</SmoothScroll>
          </OrderBagProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
