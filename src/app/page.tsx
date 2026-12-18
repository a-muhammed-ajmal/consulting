import { ArrowRight, BarChart3, CircleCheck, Minus, TrendingUp, Users } from "lucide-react";
import { PillarsVisual } from "@/components/home/SystemVisuals";
import { SequenceRail } from "@/components/home/Graphics";
import { BookConversationButton, ConversationCTABand } from "@/components/layout/ConversationCta";
import { Button } from "@/components/ui/Button";
import { CardGrid, CardGridItem } from "@/components/ui/CardGrid";
import { IconTile } from "@/components/ui/IconTile";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { StageRail } from "@/components/ui/StageRail";
import { Surface, SectionHeader } from "@/components/ui/Surface";
import { pageMetadata } from "@/lib/metadata";
import { jsonLdScript, personAndServiceJsonLd } from "@/lib/jsonLd";
import {
  CORE_OBJECTIVE,
  GUIDING_PRINCIPLE,
  INTENT_SHIFT,
  PILLARS,
  PILLARS_CLOSING,
  PILLARS_LEAD,
  POSITIONING,
  PUBLIC_TITLE,
} from "@/lib/scalability";

export const metadata = pageMetadata({
  title: "Muhammed Ajmal Consulting | Business Consultant — Dubai, UAE",
  absoluteTitle: true,
  ogTitle: "Build a successful and scalable business | Muhammed Ajmal Consulting",
  description:
    "Business Consultant in Dubai helping SMEs build a successful and scalable business through profitable & magnetic strategies, simple & sustainable AI-powered systems, and committed & competent teams.",
  path: "/",
});

/* ANCHOR §9 — the objective, in the source order. */
const objectiveIcons = [TrendingUp, Users, BarChart3];

/* WEB §8 Home — the target profile is kept unchanged from the previous release. */
const qualification = [
  "Founder-led",
  "United Arab Emirates",
  "AED 1,000,000 to AED 10,000,000 annual revenue",
  "5–50 employees",
  "3+ years operating",
  "Growth still depends heavily on the founder",
];

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(personAndServiceJsonLd()) }} />

      {/* 1. Hero */}
      <PageHero
        eyebrow={`${PUBLIC_TITLE} · Dubai, UAE`}
        spokeArc
        title={
          <>
            Build a <span className="brand-gradient-text">successful and scalable business.</span>
          </>
        }
        lead={POSITIONING}
        actions={
          <>
            <BookConversationButton className="cta-shine" />
            <Button href="/#pillars" variant="quiet">
              See the approach
            </Button>
          </>
        }
        aside={<PillarsVisual />}
      />

      {/* 2. The intent shift — ANCHOR §10.1 */}
      <Section tone="tint" width="wide" orbs>
        <SectionHeader eyebrow="The intent shift" title={INTENT_SHIFT.lead} />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <div className="stage-reveal rounded-2xl border border-line bg-white p-6 shadow-1">
            <p className="eyebrow mb-4">From</p>
            <ul className="space-y-3">
              {INTENT_SHIFT.from.map((item) => (
                <li key={item} className="flex items-start gap-2.5 font-body text-[length:var(--step-0)] text-muted">
                  <Minus className="mt-0.5 h-4 w-4 shrink-0 text-muted" strokeWidth={2.25} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="stage-reveal rounded-2xl border border-brand bg-white p-6 shadow-1">
            <p className="eyebrow mb-4">To</p>
            <ul className="space-y-3">
              {INTENT_SHIFT.to.map((item) => (
                <li key={item} className="flex items-start gap-2.5 font-body text-[length:var(--step-0)] font-medium text-ink">
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={2.25} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* 3. The core objective — ANCHOR §9. An asymmetric 5/7 split with the
          three points stacked as a divided list rather than three equal cards. */}
      <Section width="wide" orbs>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-3">Core objective</p>
            <h2 className="heading-reveal font-heading text-[length:var(--step-4)] font-extrabold text-ink">
              {CORE_OBJECTIVE.lead}
            </h2>
          </div>
          <ul className="lg:col-span-7">
            {CORE_OBJECTIVE.points.map((point, index) => {
              const Icon = objectiveIcons[index];
              return (
                <li
                  key={point}
                  className="stage-reveal card-interactive mb-3 flex items-center gap-4 rounded-2xl border border-line bg-white p-5 last:mb-0"
                >
                  <IconTile size="lg">
                    <Icon className="h-5 w-5" strokeWidth={2.25} aria-hidden="true" />
                  </IconTile>
                  <p className="min-w-0 flex-1 font-heading text-[length:var(--step-0)] font-bold text-ink">{point}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>

      {/* 4. Guiding principle — ANCHOR §10.2 */}
      <Section tone="light" width="narrow" divided>
        <SectionHeader
          eyebrow="Guiding principle"
          title={GUIDING_PRINCIPLE.steps.map((step) => step.name).join(" → ")}
        />
        <StageRail
          className="mt-12"
          stages={GUIDING_PRINCIPLE.steps.map((step, index) => ({
            marker: `0${index + 1}`,
            title: step.name,
            body: step.line,
          }))}
        />
        <div className="mt-12">
          <SequenceRail steps={GUIDING_PRINCIPLE.sequence} label={GUIDING_PRINCIPLE.sequence.join(" → ")} />
        </div>
      </Section>

      {/* 5. The Three Core Pillars of Scalability — ANCHOR §10.3. The nav's
          "Approach" link and the hero's secondary action land here. */}
      <Section id="pillars" tone="tint" width="wide" orbs>
        <SectionHeader eyebrow="The Three Core Pillars of Scalability" title={PILLARS_LEAD} />
        <CardGrid className="mt-12" columns={3} scrollReveal>
          {PILLARS.map((pillar) => (
            <CardGridItem key={pillar.id} scrollReveal>
              <Surface
                interactive
                raised
                className="h-full"
                header={
                  <>
                    <IconTile variant="numeral" size="md" className="icon-tile-spring">
                      {pillar.number}
                    </IconTile>
                    <h3 className="font-heading text-[length:var(--step-1)] font-bold text-ink">{pillar.name}</h3>
                  </>
                }
              >
                <ul className="space-y-2">
                  {pillar.components.map((component) => (
                    <li
                      key={component.name}
                      className="flex items-start gap-2.5 font-body text-[length:var(--step-0)] leading-relaxed text-muted"
                    >
                      <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={2.25} aria-hidden="true" />
                      {component.name}
                    </li>
                  ))}
                </ul>
              </Surface>
            </CardGridItem>
          ))}
        </CardGrid>
        <p className="mt-10 max-w-2xl font-body text-[length:var(--step-0)] font-medium leading-relaxed text-ink">
          {PILLARS_CLOSING}
        </p>
      </Section>

      {/* 6. Who it is for — unchanged target profile and sectors. */}
      <Section tone="light" width="wide">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-3">Built for</p>
            <h2 className="heading-reveal font-heading text-[length:var(--step-4)] font-extrabold text-ink">
              Founder-led UAE SMEs ready to make operating changes.
            </h2>
            <p className="mt-4 font-body text-[length:var(--step-0)] leading-relaxed text-muted">
              Primary sectors include trading and distribution, real estate and property services, and specialty contracting and technical services.
            </p>
          </div>
          <ul className="grid gap-3 rounded-2xl border border-line bg-white p-6 shadow-1 sm:grid-cols-2 lg:col-span-7">
            {qualification.map((item) => (
              <li
                key={item}
                className="stage-reveal flex items-start gap-2.5 font-body text-[length:var(--step-0)] text-ink"
              >
                <CircleCheck className="mt-px h-4 w-4 shrink-0 text-brand" strokeWidth={2.25} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 7. Closing call to action */}
      <ConversationCTABand />
    </>
  );
}
