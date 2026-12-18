import { SequenceRail } from "@/components/home/Graphics";
import { BookConversationButton, ConversationCTABand } from "@/components/layout/ConversationCta";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/Surface";
import { pageMetadata } from "@/lib/metadata";
import { jsonLdScript, serviceJsonLd } from "@/lib/jsonLd";
import {
  HOW_WE_START,
  PILLARS,
  PILLARS_CLOSING,
  PILLARS_LEAD,
  PRICING_LINE,
  type Pillar,
} from "@/lib/scalability";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Three Core Pillars of Scalability for SMEs: committed & competent teams, simple & sustainable AI systems, and profitable & magnetic strategies. Contact for pricing.",
  path: "/services",
});

/* Alternating bands so each pillar reads as its own section. */
const PILLAR_TONES = ["tint", "white", "tint"] as const;

/**
 * One pillar and its components, worded exactly as the source text gives them.
 * A component carries only what the text states: an opening line, its points,
 * and a closing note where there is one. Nothing is added to fill a gap.
 */
function PillarSection({ pillar, tone }: { pillar: Pillar; tone: (typeof PILLAR_TONES)[number] }) {
  return (
    <Section id={pillar.id} tone={tone} width="wide" orbs={tone === "tint"}>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <p className="eyebrow mb-3">Pillar {pillar.number}</p>
          <h2 className="heading-reveal font-heading text-[length:var(--step-4)] font-extrabold leading-tight text-ink">
            {pillar.name}
          </h2>
          {pillar.summary ? (
            <p className="mt-4 font-body text-[length:var(--step-0)] leading-relaxed text-muted">{pillar.summary}</p>
          ) : null}
        </div>
        <ol className="stage-rail lg:col-span-8">
          {pillar.components.map((component, index) => (
            <li key={component.name} className="stage-item">
              <span className="stage-marker font-mono" aria-hidden="true">
                0{index + 1}
              </span>
              <div className="stage-card rounded-2xl bg-white p-6 shadow-1">
                <h3 className="font-heading text-[length:var(--step-2)] font-bold text-ink">{component.name}</h3>
                {component.lead ? (
                  <p className="mt-3 font-body text-[length:var(--step-0)] leading-relaxed text-ink">{component.lead}</p>
                ) : null}
                {component.points ? (
                  <ul className="mt-3 space-y-2">
                    {component.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-2 font-body text-[length:var(--step-0)] leading-relaxed text-muted"
                      >
                        <span className="text-brand-ink" aria-hidden="true">
                          →
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                ) : null}
                {component.note ? (
                  <p className="mt-4 border-t border-line pt-3 font-body text-[length:var(--step-0)] font-medium leading-relaxed text-ink">
                    {component.note}
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            serviceJsonLd(
              PILLARS.map((pillar) => ({
                name: pillar.name,
                description: pillar.components.map((component) => component.name).join(" · "),
              })),
            ),
          ),
        }}
      />

      <PageHero
        eyebrow="Services"
        title="The Three Core Pillars of Scalability."
        lead={`${PILLARS_LEAD} ${PILLARS_CLOSING}`}
        actions={<BookConversationButton />}
      />

      {PILLARS.map((pillar, index) => (
        <PillarSection key={pillar.id} pillar={pillar} tone={PILLAR_TONES[index]} />
      ))}

      {/* No stages, prices, or timelines — ANCHOR §8. */}
      <Section tone="light" width="narrow" divided>
        <SectionHeader eyebrow="Getting started" title="How we start" />
        <div className="mt-12">
          <SequenceRail steps={HOW_WE_START} label={HOW_WE_START.join(" → ")} />
        </div>
        <h3 className="mt-12 font-heading text-[length:var(--step-2)] font-bold text-ink">{PRICING_LINE}</h3>
      </Section>

      <ConversationCTABand />
    </>
  );
}
