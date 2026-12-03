import type { Metadata } from "next";
import {
  Syne,
  Plus_Jakarta_Sans,
  Baloo_Paaji_2,
  Noto_Sans_Gurmukhi,
} from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/ui/SmoothScroll";

const syne = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const balooPaaji2 = Baloo_Paaji_2({
  variable: "--font-baloo-paaji",
  subsets: ["gurmukhi", "latin"],
  weight: ["600", "700", "800"],
});

const notoSansGurmukhi = Noto_Sans_Gurmukhi({
  variable: "--font-noto-gurmukhi",
  subsets: ["gurmukhi", "latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "DESI CHATKARE — Full Desi. Full Chatkara.",
  description:
    "Authentic Punjabi street-food energy in Kharar, Punjab. Full Desi. Full Chatkara. Jithe Swaad, Othe Chatkare!",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${plusJakartaSans.variable} ${balooPaaji2.variable} ${notoSansGurmukhi.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-warm-cream text-charcoal-ink font-sans">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
