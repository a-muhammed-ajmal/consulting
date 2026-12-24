import { BookConversationButton, ConversationCTABand } from "@/components/layout/ConversationCta";
import { ComponentVisual } from "@/components/services/ComponentVisual";
import { IconTile } from "@/components/ui/IconTile";
import { PageHero } from "@/components/ui/PageHero";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { PILLAR_COMPONENT_ICONS } from "@/components/ui/pillarIcons";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/Surface";
import { pageMetadata } from "@/lib/metadata";
import { jsonLdScript, serviceJsonLd } from "@/lib/jsonLd";
import { GEARS_SCENE, PHOTOS, PILLAR_PHOTOS } from "@/lib/photos";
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

function ComponentIcon({ name }: { name: string }) {
  const Icon = PILLAR_COMPONENT_ICONS[name];
  if (!Icon) return null;
  return (
    <IconTile>
      <Icon className="h-4 w-4" strokeWidth={2.25} />
    </IconTile>
  );
}

/**
 * One pillar and its components, worded exactly as the source text gives them.
 * A component carries only what the text states: an opening line, its points,
 * and a closing note where there is one. Nothing is added to fill a gap.
 */
function PillarSection({ pillar, tone }: { pillar: Pillar; tone: (typeof PILLAR_TONES)[number] }) {
  return (
    // `overflow-clip`, not hidden: a hidden ancestor would stop the left column sticking.
    <Section id={pillar.id} tone={tone} width="wide" orbs={tone === "tint"} className="overflow-clip">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <p className="eyebrow mb-3">Pillar {pillar.number}</p>
          <h2 className="heading-reveal font-heading text-[length:var(--step-4)] font-extrabold leading-tight text-ink">
            {pillar.name}
          </h2>
          {pillar.summary ? (
            <p className="mt-4 font-body text-[length:var(--step-0)] leading-relaxed text-muted">{pillar.summary}</p>
          ) : null}
          <PhotoFrame
            photo={PILLAR_PHOTOS[pillar.id]}
            sizes="(min-width: 1024px) 36vw, calc(100vw - 48px)"
            className="mt-8 rounded-3xl shadow-2"
          />
        </div>
        <ol className="stage-rail lg:col-span-7">
          {pillar.components.map((component, index) => (
            <li key={component.name} className="stage-item">
              <span className="stage-marker font-mono" aria-hidden="true">
                0{index + 1}
              </span>
              {/* The visual sits under the title on small screens, and beside the text from `xl`. */}
              <div className="stage-card grid rounded-2xl bg-white p-6 shadow-1 xl:grid-cols-[minmax(0,1fr)_15rem] xl:grid-rows-[auto_1fr] xl:gap-x-6">
                <div className="flex items-center gap-3">
                  <ComponentIcon name={component.name} />
                  <h3 className="font-heading text-[length:var(--step-2)] font-bold text-ink">{component.name}</h3>
                </div>
                <ComponentVisual
                  name={component.name}
                  className="mt-4 xl:col-start-2 xl:row-span-2 xl:row-start-1 xl:mt-0 xl:self-center"
                />
                <div>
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
        scene={GEARS_SCENE}
      />

      {PILLARS.map((pillar, index) => (
        <PillarSection key={pillar.id} pillar={pillar} tone={PILLAR_TONES[index]} />
      ))}

      {/* No stages, prices, or timelines — ANCHOR §8. */}
      <Section tone="light" width="wide" divided>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <PhotoFrame
            photo={PHOTOS.startStoryboard}
            sizes="(min-width: 1024px) 36vw, calc(100vw - 48px)"
            className="rounded-md shadow-2 lg:col-span-5"
          />
          <div className="lg:col-span-7">
            <SectionHeader eyebrow="Getting started" title="How we start" />
            {/* The numbers match the three panels of the picture. */}
            <ol className="mt-6 divide-y divide-line rounded-2xl border border-line bg-white px-5 shadow-1">
              {HOW_WE_START.map((step, index) => (
                <li
                  key={step}
                  className="flex items-center gap-4 py-4 font-heading text-[length:var(--step-0)] font-bold text-ink"
                >
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent font-mono text-[length:var(--step-0)]"
                    aria-hidden="true"
                  >
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <BookConversationButton />
              <p className="font-heading text-[length:var(--step-0)] font-bold text-ink">{PRICING_LINE}</p>
            </div>
          </div>
        </div>
      </Section>

      <ConversationCTABand />
    </>
  );
}
