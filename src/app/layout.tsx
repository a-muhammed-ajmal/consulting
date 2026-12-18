import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { SITE_NAME } from "@/lib/metadata";
import { cn } from "@/lib/utils";

// One family. Figtree carries headings, titles, display, body, UI, and small
// text. It loads as one variable file (weight 300–900), upright and italic, so
// every heading weight is real and nothing is synthesized. Body-role text is
// capped at 500 — see DESIGN. No weight list: Google serves one file per style
// whatever weights are named, and Turbopack fails the build when a weight list
// is combined with Figtree italic.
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
      "Muhammed Ajmal Consulting | Business Consultant",
    template: "%s | Muhammed Ajmal Consulting",
  },
  description:
    "Business Consultant in Dubai helping SMEs build a successful and scalable business through profitable & magnetic strategies, simple & sustainable AI-powered systems, and committed & competent teams.",
  openGraph: {
    title: "Build a successful and scalable business | Muhammed Ajmal Consulting",
    description:
      "Helping SMEs build a successful and scalable business through strategy, teams, systems and AI implementation.",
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
      className={cn(figtree.variable, "h-full antialiased")}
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
