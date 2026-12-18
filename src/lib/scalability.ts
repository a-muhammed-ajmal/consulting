/**
 * The public framework — one source for every page that shows it.
 *
 * ANCHOR §10 registers the framework: the intent shift, the guiding principle,
 * Strategy → Systems → Execution, and the Three Core Pillars of Scalability.
 * PRODUCT defines the offer built on it. The wording below is the owner's
 * "Building a Successful and Scalable Business" text, split into display-sized
 * pieces. Nothing is added: no results, numbers, prices, or timelines.
 *
 * Home, /services, /about, the Insights article, and the tests all read from
 * here, so a wording change happens once.
 */

/** ANCHOR §1. */
export const PUBLIC_TITLE = "Business Consultant";

/** The locked positioning sentence. Reproduced exactly wherever it appears. */
export const POSITIONING =
  "I help SMEs build a successful and scalable business by implementing profitable & magnetic strategies, simple & sustainable AI-powered systems, and committed & competent teams.";

/** WEB §5 — the one primary call to action, desktop and mobile alike. */
export const PRIMARY_CTA = { href: "/contact", label: "Book a Conversation →" } as const;

/** ANCHOR §8 — pricing is never published. */
export const PRICING_LINE = "Contact for pricing.";

/** ANCHOR §10.1. */
export const INTENT_SHIFT = {
  lead: "Before systems, teams, or strategies, a scalable business starts with an intent shift.",
  from: ["Survival", "Month-to-month", "Founder-dependent", "Reactive"],
  to: ["Designed growth", "AI-enabled", "System-dependent", "Team-driven", "Proactive"],
} as const;

/** ANCHOR §9 — the objective, never a promise or guarantee (ANCHOR §12). */
export const CORE_OBJECTIVE = {
  lead: "Build a business that:",
  points: [
    "Grows predictably",
    "Operates without constant founder intervention",
    "Is measurable, improvable, and eventually transferable (sellable or delegable)",
  ],
} as const;

/** ANCHOR §10.2. */
export const GUIDING_PRINCIPLE = {
  steps: [
    { name: "Owner-driven", line: "The owner defines direction and standards." },
    { name: "System-driven", line: "Systems encode those standards into repeatable workflows." },
    { name: "Team-enabled", line: "Teams operate and improve those systems." },
  ],
  sequence: ["Strategy", "Systems", "Execution"],
} as const;

export interface PillarComponent {
  readonly name: string;
  /** The component's opening statement, where the source text gives one. */
  readonly lead?: string;
  readonly points?: readonly string[];
  /** A closing line, such as "Why this matters" or the tools to use. */
  readonly note?: string;
}

export interface Pillar {
  /** Anchor id on /services. */
  readonly id: string;
  readonly number: string;
  /** The pillar's register name, as ANCHOR §10.3 lists it. */
  readonly name: string;
  /** The pillar's section heading in the source text. */
  readonly heading: string;
  readonly summary?: string;
  readonly components: readonly PillarComponent[];
}

export const PILLARS_LEAD = "A scalable business rests on three integrated pillars.";

export const PILLARS_CLOSING =
  "Each pillar reinforces the others. A weakness in one creates friction across all.";

/** ANCHOR §10.3. */
export const PILLARS: readonly Pillar[] = [
  {
    id: "committed-competent-teams",
    number: "01",
    name: "Committed & Competent Teams",
    heading: "Building a Committed and Competent Team",
    summary: "A scalable business is not built on the founder's effort — it's built on the team's ownership.",
    components: [
      {
        name: "A.S.K.-Based Hiring",
        lead: "Hire based on Attitude, Skill, Knowledge — in that order.",
        points: [
          "Attitude: alignment with company values; coachability and openness to feedback; ownership mindset vs. blame mindset.",
          "Skill: role-specific capabilities (sales, ops, finance, tech, etc.); ability to execute at the current stage of the business.",
          "Knowledge: industry understanding; product/service knowledge; market and customer awareness.",
        ],
        note: "Why this matters: technical skill without the right attitude creates friction, politics, and resistance to change — deadly for scaling.",
      },
      {
        name: "Role Clarity and Expectations",
        lead: "Every team member should know:",
        points: [
          "What they own (role scope).",
          "What success looks like (KPIs, outcomes).",
          "How they contribute to the bigger picture (strategic link).",
        ],
        note: "Tools: role scorecards (role, responsibilities, KPIs, competencies); 30-60-90 day success plans for new hires; clear reporting lines and decision boundaries.",
      },
      {
        name: "Empowerment and Authority",
        lead: "You can't scale if every decision escalates to the founder. Empowerment means:",
        points: [
          "Clear decision rights (what they can decide vs. what they must escalate).",
          "Access to tools and information.",
          "Psychological safety to make decisions and learn from mistakes.",
        ],
        note: 'Practical mechanisms: decision matrices (RACI or similar); delegation checklists; "escalation rules" (when to involve leadership).',
      },
      {
        name: "Performance Ecosystem",
        lead: "A structured environment where goals are clear, progress is visible, feedback is regular, and recognition is intentional. Key components:",
        points: [
          "Quarterly and monthly goals per role.",
          "Weekly 1:1s focused on progress, blockers, and support.",
          "Public recognition of wins.",
          "Clear consequences for chronic underperformance.",
        ],
      },
      {
        name: "Scientific Appraisals",
        lead: 'Move away from "gut-feel" evaluations. Base appraisals on:',
        points: [
          "Quantitative data (KPIs achieved, project completion rates, quality metrics).",
          "Qualitative data (behavioral alignment, collaboration, initiative).",
          "Profile insights (personality and skills assessments).",
        ],
        note: "Outcome: compensation, promotions, and development plans become objective, fair, and predictable.",
      },
    ],
  },
  {
    id: "simple-sustainable-ai-systems",
    number: "02",
    name: "Simple & Sustainable AI Systems",
    heading: "Creating Simple and Sustainable AI Systems",
    summary: "Systems are what allow the business to function without the founder as the bottleneck.",
    components: [
      {
        name: "S.M.A.R.T. Goals",
        lead: "Every department and key role should have goals that are Specific, Measurable, Achievable, Relevant, and Time-bound.",
      },
      {
        name: "Centralized Data and Automation",
        lead: "Fragmented data leads to fragmented decisions.",
        points: [
          "Centralization: one CRM, one project management system, one accounting system.",
          "Automation: lead capture, follow-up reminders, invoice generation, dashboards.",
        ],
      },
      {
        name: "Process Documentation and SOPs",
        lead: "If it's important and repeated, it should be documented.",
        points: [
          "SOPs should cover sales workflows, onboarding, service delivery, issue resolution, and financial routines.",
          "Good SOPs are simple, visual, accessible, and living documents.",
        ],
      },
      {
        name: "The Meeting Rhythm",
        lead: "Meetings are not the enemy — bad meetings are.",
        points: [
          "Daily (10–15 min): stand-up/huddle (what was done, what's today, blockers).",
          "Weekly (45–60 min): department/leadership sync (KPIs, progress, issues).",
          "Monthly (90–120 min): strategic review (wins, lessons, adjustments).",
          "Quarterly (half-day): strategy and direction.",
        ],
      },
      {
        name: "AI Integration",
        lead: "AI makes systems faster and less dependent on people's memory. Add AI only after the process is clear.",
        points: [
          "Lead capture: AI collects leads from the website, WhatsApp, email, and forms into the CRM.",
          "Follow-ups: AI sends reminders and drafts follow-up messages.",
          "Invoicing: AI generates invoices and sends payment reminders.",
          "Dashboards: AI updates KPIs and summarizes what changed.",
          "SOPs: AI turns recorded tasks into SOP drafts and answers team questions from them.",
          "Meetings: AI records notes, decisions, and action items.",
        ],
        note: "People review AI output and make the final decisions.",
      },
    ],
  },
  {
    id: "profitable-magnetic-strategies",
    number: "03",
    name: "Profitable & Magnetic Strategies",
    heading: "Developing Profitable and Magnetic Strategies",
    components: [
      {
        name: "The 80/20 Marketing Rule",
        points: [
          "80% value-driven: education, insights, case studies, problem-solving.",
          "20% direct selling: offers, promotions, calls to action.",
        ],
      },
      {
        name: "Clear Positioning",
        lead: "You can't scale if you're trying to be everything to everyone. Define who you serve, what problems you solve, and what makes you unique.",
      },
      {
        name: "Cross-Functional Optimization",
        points: [
          "Sales: improve qualification, conversion, and retention.",
          "Operations: reduce waste, standardize delivery, enhance experience.",
          "Finance: improve margins, manage cash flow, support strategic investments.",
        ],
      },
      {
        name: "Offer and Pricing Strategy",
        points: ["Tiered offers (entry, core, premium).", "Recurring revenue models.", "Value-based pricing."],
      },
    ],
  },
];

/** WEB §8 Services — how an engagement starts. No stages, prices, or timelines. */
export const HOW_WE_START = ["Book a conversation", "Agree what to fix first", "Work across the pillars"] as const;
