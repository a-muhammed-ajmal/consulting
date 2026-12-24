import { CalendlyWidget } from "@/components/contact/CalendlyWidget";
import { ContactForm } from "@/components/contact/ContactForm";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Button } from "@/components/ui/Button";
import { Surface } from "@/components/ui/Surface";
import { WHATSAPP_LINK } from "@/lib/env";
import { PageHero } from "@/components/ui/PageHero";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/metadata";
import { PHOTOS } from "@/lib/photos";
import { PUBLIC_TITLE } from "@/lib/scalability";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Book a conversation with Muhammed Ajmal, Business Consultant in Dubai. Send an inquiry, book a time, or message on WhatsApp. Contact for pricing.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Book a conversation."
        lead={`Send an inquiry, ${WHATSAPP_LINK ? "book a time, or message on WhatsApp" : "or book a time"}. We agree what to fix first, then work across the pillars. Contact for pricing.`}
        note="Built for founder-led UAE businesses with AED 1,000,000 to AED 10,000,000 annual revenue, 5–50 employees, and operating changes the founder can approve."
        photo={PHOTOS.conversationChairs}
      />

      {/* 7/5 split rather than two equal halves: the enquiry form is the primary
          path and the booking widget supports it. */}
      <Section tone="tint" width="wide" orbs>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 className="heading-reveal font-heading text-[length:var(--step-4)] font-extrabold text-ink">Send an inquiry</h2>
            <p className="mt-2 font-body text-[length:var(--step-0)] leading-relaxed text-muted">
              For a specific question or a scope you would like to discuss.
            </p>
            <div className="mt-6 rounded-2xl border border-line bg-white p-6 shadow-1">
              <ContactForm />
            </div>
          </div>
          <div className="lg:col-span-5">
            <h2 className="heading-reveal font-heading text-[length:var(--step-4)] font-extrabold text-ink">Book a conversation</h2>
            <p className="mt-2 font-body text-[length:var(--step-0)] leading-relaxed text-muted">
              Pick a time that suits you and come with the question you most want to solve.
            </p>
            <PhotoFrame
              photo={PHOTOS.founderWide}
              sizes="(min-width: 1024px) 36vw, calc(100vw - 48px)"
              className="mt-6 shadow-2"
            >
              <div className="glass-panel absolute bottom-3 left-3 rounded-xl px-4 py-2.5">
                <p className="font-heading text-[length:var(--step-0)] font-bold text-ink">Muhammed Ajmal</p>
                <p className="font-body text-xs text-brand-ink">{PUBLIC_TITLE}</p>
              </div>
            </PhotoFrame>
            <div className="mt-6">
              <CalendlyWidget />
            </div>

            {/*
              What to bring, not what to expect back. A response-time
              commitment is not stated in any governing document, so none is
              invented here.
            */}
            <Surface className="mt-6" tone="muted">
              <p className="eyebrow mb-3">What to send</p>
              <ul className="space-y-2 font-body text-[length:var(--step-0)] leading-relaxed text-ink">
                <li>The operating problem as you see it today.</li>
                <li>What you have already tried.</li>
              </ul>
            </Surface>

            {WHATSAPP_LINK && (
              <div className="mt-4">
                <Button href={WHATSAPP_LINK} external variant="whatsapp" fullWidth>
                  <WhatsAppIcon className="h-6 w-6 text-white" />
                  Message on WhatsApp
                </Button>
              </div>
            )}
          </div>
        </div>
      </Section>
    </>
  );
}
