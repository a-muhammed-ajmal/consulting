import {
  ArrowRight,
  Banknote,
  BarChart3,
  CalendarClock,
  CircleCheck,
  MapPin,
  Minus,
  Network,
  TrendingUp,
  UserRound,
  Users,
} from "lucide-react";
import { SequenceRail } from "@/components/home/Graphics";
import { BookConversationButton, ConversationCTABand } from "@/components/layout/ConversationCta";
import { Button } from "@/components/ui/Button";
import { CardGrid, CardGridItem } from "@/components/ui/CardGrid";
import { IconTile } from "@/components/ui/IconTile";
import { PageHero } from "@/components/ui/PageHero";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { PILLAR_COMPONENT_ICONS } from "@/components/ui/pillarIcons";
import { Section } from "@/components/ui/Section";
import { StageRail } from "@/components/ui/StageRail";
import { Surface, SectionHeader } from "@/components/ui/Surface";
import { pageMetadata } from "@/lib/metadata";
import { jsonLdScript, personAndServiceJsonLd } from "@/lib/jsonLd";
import { PHOTOS, PILLAR_PHOTOS } from "@/lib/photos";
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

/** Two-up cards from 768px, full width below. */
const HALF_WIDTH = "(min-width: 1280px) 600px, (min-width: 768px) 47vw, calc(100vw - 48px)";

/* WEB §8 Home — the target profile is kept unchanged from the previous release. */
const qualification = [
  { icon: UserRound, label: "Founder-led" },
  { icon: MapPin, label: "United Arab Emirates" },
  { icon: Banknote, label: "AED 1,000,000 to AED 10,000,000 annual revenue" },
  { icon: Users, label: "5–50 employees" },
  { icon: CalendarClock, label: "3+ years operating" },
  { icon: Network, label: "Growth still depends heavily on the founder" },
];

/* WEB §8 Home — the three primary sectors, one picture each. */
const sectors = [
  { photo: PHOTOS.sectorTrading, name: "Trading and distribution" },
  { photo: PHOTOS.sectorProperty, name: "Real estate and property services" },
  { photo: PHOTOS.sectorContracting, name: "Specialty contracting and technical services" },
];

/** The founder's portrait, set over the hero skyline. */
function FounderCard() {
  return (
    <div className="relative z-10 -mt-24 ml-auto mr-4 w-48 sm:w-56 lg:mr-0 lg:mt-0 lg:w-72">
      <div className="absolute -left-3 -top-3 h-20 w-20 rounded-tl-3xl border-l-2 border-t-2 border-accent" aria-hidden="true" />
      <PhotoFrame
        photo={PHOTOS.founderPortrait}
        preload
        sizes="(min-width: 1024px) 288px, (min-width: 640px) 224px, 192px"
        className="aspect-[4/5] rounded-3xl border-4 border-white shadow-3"
      >
        <div className="glass-panel absolute inset-x-2 bottom-2 rounded-2xl px-3 py-2.5">
          <p className="font-heading text-[length:var(--step-0)] font-bold text-ink">Muhammed Ajmal</p>
          <p className="font-body text-xs text-brand-ink">{PUBLIC_TITLE}</p>
        </div>
      </PhotoFrame>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(personAndServiceJsonLd()) }} />

      {/* 1. Hero */}
      <PageHero
        eyebrow={`${PUBLIC_TITLE} · Dubai, UAE`}
        photo={PHOTOS.officeSkyline}
        aside={<FounderCard />}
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
      />

      {/* 2. The intent shift — ANCHOR §10.1 */}
      <Section tone="tint" width="wide" orbs>
        <SectionHeader eyebrow="The intent shift" title={INTENT_SHIFT.lead} />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <Surface
            className="stage-reveal"
            media={<PhotoFrame photo={PHOTOS.deskOverloaded} sizes={HALF_WIDTH} className="aspect-[16/9] rounded-none" />}
          >
            <p className="eyebrow mb-4">From</p>
            <ul className="space-y-3">
              {INTENT_SHIFT.from.map((item) => (
                <li key={item} className="flex items-start gap-2.5 font-body text-[length:var(--step-0)] text-muted">
                  <Minus className="mt-0.5 h-4 w-4 shrink-0 text-muted" strokeWidth={2.25} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Surface>
          <Surface
            className="stage-reveal border-brand"
            media={<PhotoFrame photo={PHOTOS.deskOrganised} sizes={HALF_WIDTH} className="aspect-[16/9] rounded-none" />}
          >
            <p className="eyebrow mb-4">To</p>
            <ul className="space-y-3">
              {INTENT_SHIFT.to.map((item) => (
                <li key={item} className="flex items-start gap-2.5 font-body text-[length:var(--step-0)] font-medium text-ink">
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={2.25} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Surface>
        </div>
      </Section>

      {/* 3. The core objective — ANCHOR §9. An asymmetric 5/7 split: the picture
          on the left, the three points stacked beside it. */}
      <Section width="wide" orbs>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <PhotoFrame
            photo={PHOTOS.risingSteps}
            sizes="(min-width: 1024px) 36vw, calc(100vw - 48px)"
            className="rounded-3xl shadow-2 lg:col-span-5 lg:aspect-[5/4]"
          />
          <div className="lg:col-span-7">
            <p className="eyebrow mb-3">Core objective</p>
            <h2 className="heading-reveal mb-8 font-heading text-[length:var(--step-4)] font-extrabold text-ink">
              {CORE_OBJECTIVE.lead}
            </h2>
            <ul>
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
        </div>
      </Section>

      {/* 4. Guiding principle — ANCHOR §10.2 */}
      <Section tone="light" width="wide" divided>
        <SectionHeader
          eyebrow="Guiding principle"
          title={GUIDING_PRINCIPLE.steps.map((step) => step.name).join(" → ")}
        />
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-7">
            <StageRail
              stages={GUIDING_PRINCIPLE.steps.map((step, index) => ({
                marker: `0${index + 1}`,
                title: step.name,
                body: step.line,
              }))}
            />
          </div>
          <PhotoFrame
            photo={PHOTOS.notebookDesk}
            sizes="(min-width: 1024px) 36vw, calc(100vw - 48px)"
            className="order-first rounded-3xl shadow-2 lg:order-none lg:col-span-5 lg:aspect-[5/4]"
          />
        </div>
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
                media={
                  <PhotoFrame
                    photo={PILLAR_PHOTOS[pillar.id]}
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, calc(100vw - 48px)"
                    className="rounded-none"
                  />
                }
                header={
                  <>
                    <IconTile variant="numeral" size="md" className="icon-tile-spring">
                      {pillar.number}
                    </IconTile>
                    <h3 className="font-heading text-[length:var(--step-1)] font-bold text-ink">{pillar.name}</h3>
                  </>
                }
              >
                <ul className="space-y-3">
                  {pillar.components.map((component) => {
                    const Icon = PILLAR_COMPONENT_ICONS[component.name] ?? CircleCheck;
                    return (
                      <li
                        key={component.name}
                        className="flex items-center gap-3 font-body text-[length:var(--step-0)] leading-snug text-muted"
                      >
                        <IconTile size="sm">
                          <Icon className="h-3.5 w-3.5" strokeWidth={2.25} />
                        </IconTile>
                        {component.name}
                      </li>
                    );
                  })}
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
            {qualification.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="stage-reveal flex items-center gap-3 font-body text-[length:var(--step-0)] text-ink"
              >
                <IconTile>
                  <Icon className="h-4 w-4" strokeWidth={2.25} />
                </IconTile>
                {label}
              </li>
            ))}
          </ul>
        </div>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {sectors.map(({ photo, name }) => (
            <li key={name} className="stage-reveal">
              <PhotoFrame photo={photo} decorative sizes="(min-width: 768px) 31vw, calc(100vw - 48px)" className="shadow-2">
                <div className="absolute inset-0 bg-linear-to-t from-canvas-dark/90 via-canvas-dark/30 to-transparent" />
                <p className="absolute inset-x-5 bottom-4 font-heading text-[length:var(--step-0)] font-bold leading-snug text-white">
                  {name}
                </p>
              </PhotoFrame>
            </li>
          ))}
        </ul>
      </Section>

      {/* 7. Closing call to action */}
      <ConversationCTABand />
    </>
  );
}
