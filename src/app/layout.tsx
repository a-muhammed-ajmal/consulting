import type { Metadata, Viewport } from "next";
import { Lexend } from "next/font/google";
import { Figtree } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { SITE_NAME } from "@/lib/metadata";
import { cn } from "@/lib/utils";

// Two families. Lexend carries headings, titles, and display type. It loads as
// one variable file (weight 100–900), so semibold, bold, and extrabold headings
// each render a real weight — nothing is synthesized. Lexend has no italic, so
// heading-face text is never set italic.
const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
  display: "swap",
});

// Figtree carries body, UI, and small text, capped at weight 500 — see DESIGN.
// It also loads as a variable file, upright and italic: Google serves one file
// per style whatever weights are named, and Turbopack fails the build when a
// weight list is combined with Figtree italic. Italic is for the one footnote.
const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.muhammedajmal.com"),
  title: {
    default:
      "Muhammed Ajmal Consulting | Business Operations & Growth Consultant",
    template: "%s | Muhammed Ajmal Consulting",
  },
  description:
    "Business operations and growth consulting for founder-led UAE SMEs. Build systems, ownership, visibility, and consistent execution that reduce founder dependency.",
  openGraph: {
    title: "Build a business that grows beyond the founder | Muhammed Ajmal Consulting",
    description:
      "Business operations and growth consulting for founder-led UAE SMEs.",
    url: "https://www.muhammedajmal.com",
    siteName: SITE_NAME,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={cn(lexend.variable, figtree.variable, "h-full antialiased")}
    >
      <body className="min-h-full flex flex-col bg-canvas text-ink font-body">
        {/* Keyboard-only escape past the nav. Off-screen until focused; the global
            :focus-visible rule in globals.css supplies the outline. */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-brand focus:px-5 focus:py-3 focus:font-heading focus:text-[length:var(--step-0)] focus:font-bold focus:text-white"
        >
          Skip to content
        </a>
        <Navigation />
        <main id="main-content" className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
