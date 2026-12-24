"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NewsletterForm } from "@/components/newsletter/NewsletterForm";
import { BrandLockup } from "@/components/layout/BrandLogo";
import { BookConversationButton } from "@/components/layout/ConversationCta";
import { SkylineSilhouette } from "@/components/layout/SkylineSilhouette";
import { LinkedInIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { WHATSAPP_LINK } from "@/lib/env";
import { LINKEDIN_URL } from "@/lib/social";
import { cn } from "@/lib/utils";

const links = [
  { href: "/#pillars", label: "Approach" },
  { href: "/services", label: "Services" },
  { href: "/insights", label: "Insights" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
];

const iconLinkClasses =
  "inline-flex h-11 w-11 items-center justify-center rounded-full shadow-1 transition-transform duration-200 ease-out hover:-translate-y-0.5";

/**
 * Three equal-height columns on one baseline — who, where, and the newsletter —
 * over the skyline, closed by a single bar. Two columns with the newsletter
 * beneath on tablets and phones held sideways; one stack on phones, with the
 * links still two-up so the footer stays short.
 */
export function Footer() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) return null;

  return (
    <footer className="relative overflow-hidden border-t border-line bg-canvas-light px-6 pt-10 text-ink lg:pt-14">
      <SkylineSilhouette className="pointer-events-none absolute bottom-0 left-1/2 w-[960px] max-w-none -translate-x-1/2 text-brand-soft sm:w-[1200px] xl:w-full" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col items-start lg:col-span-4">
            <Link href="/" className="transition-opacity hover:opacity-90">
              <BrandLockup className="w-full max-w-[220px]" sizes="220px" />
            </Link>
            {/* WEB §5 fixes this descriptor word for word, including the location
                clause. It is one sentence, not a descriptor plus a city line. */}
            <p className="mt-4 max-w-xs font-body text-[length:var(--step-0)] leading-relaxed text-muted">
              Helping SMEs build a successful and scalable business — based in Dubai, United Arab Emirates.
            </p>
            <BookConversationButton className="mt-5 w-full sm:w-auto" />
          </div>

          <div className="lg:col-span-3">
            <p className="font-heading text-xs font-semibold uppercase text-brand-ink">Explore</p>
            <nav aria-label="Footer navigation" className="mt-2">
              <ul className="grid grid-cols-2 gap-x-6">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="flex min-h-11 items-center font-body text-[length:var(--step-0)] font-medium text-ink transition-colors duration-200 hover:text-brand"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="grid gap-4 rounded-2xl border border-line bg-white p-5 shadow-1 sm:col-span-2 md:grid-cols-2 md:items-center md:gap-8 lg:col-span-5 lg:grid-cols-1 lg:gap-4 lg:p-6">
            <div>
              <p className="eyebrow mb-2">Newsletter</p>
              <h2 className="font-heading text-[length:var(--step-1)] font-bold text-ink">Practical operating insight</h2>
              <p className="mt-1 font-body text-[length:var(--step-0)] leading-relaxed text-muted">
                For founder-led UAE SMEs. Sent when there is something worth sending.
              </p>
            </div>
            <NewsletterForm compact />
          </div>
        </div>

        <div className="mt-10 flex items-center justify-between gap-6 pb-4 pt-6 lg:mt-14">
          <p className="font-body text-xs text-ink">
            © {new Date().getFullYear()} Muhammed Ajmal Consulting. All rights reserved.
          </p>
          <div className="flex shrink-0 gap-3">
            {WHATSAPP_LINK ? (
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                aria-label="Message on WhatsApp"
                className={cn(iconLinkClasses, "bg-whatsapp text-white")}
              >
                <WhatsAppIcon className="h-6 w-6" />
              </a>
            ) : null}
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Muhammed Ajmal on LinkedIn"
              className={cn(iconLinkClasses, "bg-brand-ink text-white")}
            >
              <LinkedInIcon className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
