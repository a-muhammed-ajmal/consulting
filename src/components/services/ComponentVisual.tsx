import type { ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Bot,
  Check,
  Database,
  Link2,
  Mail,
  RefreshCw,
  Scale,
  Sheet,
  Star,
  StickyNote,
  Target,
  User,
  UserCheck,
  Workflow,
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * A small picture for each pillar component, built from the source text's own
 * words. Every one has a different form on purpose: the shape carries the idea
 * (an order, a loop, a fork, a share), so no two components look alike.
 *
 * HTML, not SVG text, so the labels stay readable on a phone. Decorative: the
 * card beside it says the same thing in full.
 */

const LABEL = "font-heading text-xs font-bold leading-tight";

/** Attitude, then Skill, then Knowledge: the order is the message. */
function HiringOrder() {
  const rows = [
    { word: "Attitude", width: "w-full", fill: "bg-brand-ink text-white" },
    { word: "Skill", width: "w-10/12", fill: "bg-brand text-white" },
    { word: "Knowledge", width: "w-8/12", fill: "bg-white text-brand-ink" },
  ];
  return (
    <div className="space-y-2">
      {rows.map(({ word, width, fill }, index) => (
        <div key={word} className={cn("flex items-center gap-2 rounded-lg px-3 py-2.5", LABEL, width, fill)}>
          <span className="font-mono">{index + 1}</span>
          {word}
        </div>
      ))}
    </div>
  );
}

/** One person, one scorecard. */
function RoleScorecard() {
  const rows = [
    { icon: User, word: "What they own" },
    { icon: Target, word: "What success is" },
    { icon: Link2, word: "Bigger picture" },
  ];
  return (
    <div className="mx-auto max-w-52 overflow-hidden rounded-xl bg-white shadow-1">
      <div className="flex items-center gap-2 bg-brand px-3 py-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-brand-ink">
          <UserCheck className="h-4 w-4" strokeWidth={2.25} />
        </span>
        <span className={cn(LABEL, "text-white")}>Role scorecard</span>
      </div>
      <ul className="divide-y divide-line px-3">
        {rows.map(({ icon: Icon, word }) => (
          <li key={word} className={cn("flex items-center gap-2 py-2 text-ink", LABEL)}>
            <Icon className="h-3.5 w-3.5 shrink-0 text-brand" strokeWidth={2.5} />
            {word}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** One decision, two ways: most stop here, a few go up. */
function DecisionFork() {
  return (
    <div className="mx-auto max-w-56 text-center">
      <span className={cn("inline-block rounded-full border-2 border-brand-ink bg-white px-4 py-1.5 text-ink", LABEL)}>
        A decision
      </span>
      <div className="mx-auto h-4 w-0.5 bg-brand-ink" />
      <div className="mx-[25%] h-4 rounded-t-lg border-x-2 border-t-2 border-brand-ink" />
      <div className="grid grid-cols-2 gap-2">
        <div className={cn("rounded-xl bg-brand px-1 py-3 text-white", LABEL)}>
          <Check className="mx-auto mb-1 h-5 w-5" strokeWidth={3} />
          Decide
        </div>
        <div className={cn("rounded-xl border-2 border-dashed border-brand-ink px-1 py-3 text-brand-ink", LABEL)}>
          <ArrowUp className="mx-auto mb-1 h-5 w-5" strokeWidth={3} />
          Escalate
        </div>
      </div>
    </div>
  );
}

/** A loop that keeps turning. */
function PerformanceLoop() {
  const nodes = [
    { word: "Goals", place: "left-1/2 top-0 -translate-x-1/2" },
    { word: "Progress", place: "right-0 top-1/2 -translate-y-1/2" },
    { word: "Feedback", place: "bottom-0 left-1/2 -translate-x-1/2" },
    { word: "Recognition", place: "left-0 top-1/2 -translate-y-1/2" },
  ];
  return (
    <div className="relative mx-auto h-40 max-w-52">
      <span className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2">
        <span className="block h-full w-full animate-[spin_24s_linear_infinite] rounded-full border-[3px] border-dashed border-brand" />
      </span>
      <RefreshCw className="absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 text-brand" strokeWidth={2.25} />
      {nodes.map(({ word, place }) => (
        <span key={word} className={cn("absolute rounded-full bg-white px-2 py-1.5 text-ink shadow-1", LABEL, place)}>
          {word}
        </span>
      ))}
    </div>
  );
}

/** Three kinds of evidence, one fair result. */
function FairAppraisal() {
  return (
    <div className="text-center">
      <div className="grid grid-cols-3 gap-1.5">
        {["Numbers", "Behavior", "Profile"].map((word) => (
          <span key={word} className={cn("rounded-t-xl border-b-4 border-brand bg-white px-0.5 py-2.5 text-ink", LABEL)}>
            {word}
          </span>
        ))}
      </div>
      <div className="mx-auto h-9 w-9/12 bg-brand/30 [clip-path:polygon(0_0,100%_0,66%_100%,34%_100%)]" />
      <span className={cn("inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-ink", LABEL)}>
        <Scale className="h-4 w-4" strokeWidth={2.5} />
        Fair result
      </span>
    </div>
  );
}

/** The acronym, one keycap per word. */
function SmartKeys() {
  return (
    <div className="flex flex-wrap gap-2">
      {["Specific", "Measurable", "Achievable", "Relevant", "Time-bound"].map((word) => (
        <span key={word} className={cn("inline-flex items-center rounded-lg bg-white pr-2 text-ink shadow-1", LABEL)}>
          <span className="mr-0.5 flex h-8 w-7 items-center justify-center rounded-l-lg bg-accent text-[length:var(--step-0)] font-extrabold">
            {word[0]}
          </span>
          {word.slice(1)}
        </span>
      ))}
    </div>
  );
}

/** Loose pieces on the left, one stack on the right. */
function ScatteredToCentral() {
  const loose = [
    { icon: Sheet, place: "left-0 top-1 -rotate-12" },
    { icon: Mail, place: "right-0 top-8 rotate-12" },
    { icon: StickyNote, place: "bottom-1 left-1 rotate-6" },
  ];
  return (
    <div className="mx-auto flex max-w-60 items-center gap-2">
      <div className="relative h-28 w-18 shrink-0">
        {loose.map(({ icon: Icon, place }) => (
          <span
            key={place}
            className={cn("absolute flex h-9 w-9 items-center justify-center rounded-lg border-2 border-dashed border-muted bg-white text-muted", place)}
          >
            <Icon className="h-4 w-4" />
          </span>
        ))}
      </div>
      <ArrowRight className="h-5 w-5 shrink-0 text-brand" strokeWidth={3} />
      <div className="min-w-0 flex-1 overflow-hidden rounded-xl bg-brand text-center text-white shadow-1">
        <Database className="mx-auto my-2 h-5 w-5" strokeWidth={2.25} />
        {["CRM", "Projects", "Accounts"].map((word) => (
          <span key={word} className={cn("block border-t border-white/30 py-1.5", LABEL)}>
            {word}
          </span>
        ))}
      </div>
    </div>
  );
}

/** A page with four ticks. */
function SopSheet() {
  return (
    <div className="relative mx-auto max-w-44 rounded-lg bg-white p-4 pt-5 shadow-2 [clip-path:polygon(0_0,calc(100%-22px)_0,100%_22px,100%_100%,0_100%)]">
      <span className="absolute right-0 top-0 h-[22px] w-[22px] bg-brand/30" />
      <span className={cn("text-brand-ink", LABEL)}>SOP</span>
      <ul className="mt-2 space-y-2">
        {["Simple", "Visual", "Accessible", "Living"].map((word) => (
          <li key={word} className={cn("flex items-center gap-2 text-ink", LABEL)}>
            <span className="flex h-5 w-5 items-center justify-center rounded border-2 border-brand text-brand">
              <Check className="h-3 w-3" strokeWidth={4} />
            </span>
            {word}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The longer the gap between meetings, the longer the meeting. */
function MeetingBars() {
  const bars = [
    { word: "Day", time: "10–15 min", height: "h-6" },
    { word: "Week", time: "45–60 min", height: "h-12" },
    { word: "Month", time: "90–120 min", height: "h-20" },
    { word: "Quarter", time: "Half day", height: "h-28" },
  ];
  return (
    <div className="mx-auto grid max-w-64 grid-cols-4 items-end gap-1.5 text-center">
      {bars.map(({ word, time, height }, index) => (
        <div key={word}>
          <span className="mb-1 block font-body text-xs leading-tight text-muted">{time}</span>
          <span className={cn("block rounded-t-lg", height, index === 3 ? "bg-accent" : "bg-brand")} />
          <span className={cn("mt-1.5 block text-ink", LABEL)}>{word}</span>
        </div>
      ))}
    </div>
  );
}

/** The process first, AI second, people last. */
function AiInTheMiddle() {
  const steps = [
    { icon: Workflow, word: "Clear process", fill: "bg-white text-brand-ink" },
    { icon: Bot, word: "AI makes it faster", fill: "bg-brand text-white" },
    { icon: UserCheck, word: "People decide", fill: "bg-accent text-ink" },
  ];
  return (
    <div className="mx-auto w-fit">
      {steps.map(({ icon: Icon, word, fill }, index) => (
        <div key={word}>
          {index > 0 ? <ArrowDown className="my-1 ml-3 h-4 w-4 text-brand" strokeWidth={3} /> : null}
          <div className="flex items-center gap-3">
            <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-full shadow-1", fill)}>
              <Icon className="h-5 w-5" strokeWidth={2.25} />
            </span>
            <span className={cn("text-ink", LABEL)}>{word}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Ten squares: eight give, two sell. */
function EightyTwenty() {
  return (
    <div className="mx-auto max-w-56">
      <div className="grid grid-cols-5 gap-1.5">
        {Array.from({ length: 10 }, (_, index) => (
          <span key={index} className={cn("aspect-square rounded-md", index < 8 ? "bg-brand" : "bg-accent")} />
        ))}
      </div>
      <div className="mt-3 flex justify-between gap-2">
        <span className={cn("text-brand-ink", LABEL)}>
          <span className="block text-[length:var(--step-2)]">80%</span>
          value
        </span>
        <span className={cn("text-right text-ink", LABEL)}>
          <span className="block text-[length:var(--step-2)]">20%</span>
          selling
        </span>
      </div>
    </div>
  );
}

/** One clear customer in the crowd. */
function OneInTheCrowd() {
  return (
    <div className="mx-auto max-w-52">
      <div className="grid grid-cols-6 place-items-center gap-2">
        {Array.from({ length: 18 }, (_, index) =>
          index === 9 ? (
            <span
              key={index}
              className="flex h-7 w-7 scale-125 items-center justify-center rounded-full bg-accent text-ink ring-4 ring-brand"
            >
              <User className="h-4 w-4" strokeWidth={3} />
            </span>
          ) : (
            <User key={index} className="h-5 w-5 text-muted/50" />
          ),
        )}
      </div>
      <p className={cn("mt-4 text-center text-ink", LABEL)}>Who you serve</p>
    </div>
  );
}

/** Three departments that overlap. */
function OverlappingCircles() {
  const circles = [
    { word: "Sales", place: "left-1/2 top-0 -translate-x-1/2 bg-brand/25 items-start pt-6" },
    { word: "Operations", place: "bottom-0 left-0 bg-accent/50 items-end justify-start pb-7 pl-2" },
    { word: "Finance", place: "bottom-0 right-0 bg-brand-ink/25 items-end justify-end pb-7 pr-4" },
  ];
  return (
    <div className="relative mx-auto h-40 w-44">
      {circles.map(({ word, place }) => (
        <span key={word} className={cn("absolute flex h-26 w-26 justify-center rounded-full text-ink", LABEL, place)}>
          {word}
        </span>
      ))}
    </div>
  );
}

/** Entry, core, premium. */
function PriceTiers() {
  const tiers = [
    { word: "Entry", stars: 1, fill: "bg-white text-ink", pad: "py-3" },
    { word: "Core", stars: 2, fill: "bg-brand text-white", pad: "py-5" },
    { word: "Premium", stars: 3, fill: "bg-brand-ink text-white", pad: "py-7" },
  ];
  return (
    <div className="mx-auto grid max-w-60 grid-cols-3 items-center gap-1.5 text-center">
      {tiers.map(({ word, stars, fill, pad }) => (
        <div key={word} className={cn("rounded-xl shadow-1", LABEL, fill, pad)}>
          <span className="mb-2 flex justify-center gap-0.5">
            {Array.from({ length: stars }, (_, index) => (
              <Star key={index} className="h-3 w-3 fill-accent text-accent" />
            ))}
          </span>
          {word}
        </div>
      ))}
    </div>
  );
}

/** Keyed by the component's name in `scalability.ts`. */
export const COMPONENT_VISUALS: Readonly<Record<string, () => ReactNode>> = {
  "A.S.K.-Based Hiring": HiringOrder,
  "Role Clarity and Expectations": RoleScorecard,
  "Empowerment and Authority": DecisionFork,
  "Performance Ecosystem": PerformanceLoop,
  "Scientific Appraisals": FairAppraisal,
  "S.M.A.R.T. Goals": SmartKeys,
  "Centralized Data and Automation": ScatteredToCentral,
  "Process Documentation and SOPs": SopSheet,
  "The Meeting Rhythm": MeetingBars,
  "AI Integration": AiInTheMiddle,
  "The 80/20 Marketing Rule": EightyTwenty,
  "Clear Positioning": OneInTheCrowd,
  "Cross-Functional Optimization": OverlappingCircles,
  "Offer and Pricing Strategy": PriceTiers,
};

export function ComponentVisual({ name, className }: { name: string; className?: string }) {
  const Visual = COMPONENT_VISUALS[name];
  if (!Visual) return null;
  return (
    <div aria-hidden="true" className={cn("rounded-2xl bg-brand-tint p-4", className)}>
      <Visual />
    </div>
  );
}
