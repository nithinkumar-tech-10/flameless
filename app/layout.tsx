import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Oswald } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { EmberCursor } from "@/components/EmberCursor";
import { IntroProvider } from "@/components/IntroContext";
import { IntroVideo } from "@/components/IntroVideo";
import { CollegeHeaderBand } from "@/components/CollegeHeaderBand";
import { Navbar } from "@/components/Navbar";
import { EVENT_DATA } from "@/data/event";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://flamelessmagic.gmit.ac.in"
  ),
  title: `${EVENT_DATA.name} | ${EVENT_DATA.college.name}`,
  description: `${EVENT_DATA.subtitle} — ${EVENT_DATA.tagline} ${EVENT_DATA.description}`,
  keywords: [
    "Flameless Magic 2K26",
    "GMIT Campus Mandya",
    "G. Madegowda Institute of Technology",
    "Cooking Without Fire Competition",
  ],
  openGraph: {
    title: `${EVENT_DATA.name} — ${EVENT_DATA.tagline}`,
    description: `${EVENT_DATA.subtitle} · ${EVENT_DATA.dateDisplay} · ${EVENT_DATA.venue.name}`,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${EVENT_DATA.name} — ${EVENT_DATA.tagline}`,
    description: `${EVENT_DATA.subtitle} · ${EVENT_DATA.dateDisplay} · ${EVENT_DATA.venue.name}`,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${oswald.variable} ${cormorant.variable} ${inter.variable} scroll-smooth`}
    >
      <body className="bg-futuristic-grid min-h-screen bg-emerald text-cream antialiased">
        <IntroProvider>
          <IntroVideo />
          <div id="top-focus-anchor" tabIndex={-1} className="sr-only" />
          <div aria-hidden="true" className="grain-overlay" />
          <EmberCursor />
          <SmoothScrollProvider>
            <CollegeHeaderBand />
            <Navbar />
            <main>{children}</main>
          </SmoothScrollProvider>
        </IntroProvider>
      </body>
    </html>
  );
}
