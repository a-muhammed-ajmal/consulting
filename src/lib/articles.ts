import { readingTimeMinutes } from "./readingTime";
import {
  CORE_OBJECTIVE,
  GUIDING_PRINCIPLE,
  INTENT_SHIFT,
  PILLARS,
  PILLARS_CLOSING,
  PILLARS_LEAD,
  POSITIONING,
  PUBLIC_TITLE,
  type PillarComponent,
} from "./scalability";

export interface ArticleStage {
  n: string;
  name: string;
  /** Optional: a stage whose only intro line would repeat its name has none. */
  body?: string;
  practice?: string[];
  ask?: string;
}

export interface Article {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  category: string;
  categorySlug: string;
  publishedAt: string;
  updatedAt: string;
  excerpt: string;
  author: { name: string; role: string; bioParagraphs: string[] };
  intro: string[];
  /** The first section. `points` renders as a list under the body. */
  founderTrap: { heading: string; body: string; points?: string[] };
  /** The staged section. `practiceLabel` heads each stage's list. */
  theFix: { heading: string; body: string; stages: ArticleStage[]; practiceLabel?: string };
  payoff: { heading: string; body: string; pullQuote: string; points?: string[] };
  whereToStart?: { heading: string; body: string[] };
  cta: { heading: string; body: string };
}

/** One author block for every article, so the title and positioning stay in step. */
const AUTHOR: Article["author"] = {
  name: "Muhammed Ajmal",
  role: PUBLIC_TITLE,
  bioParagraphs: [
    `Muhammed Ajmal is a ${PUBLIC_TITLE} based in Dubai, working with founder-led UAE SMEs.`,
    POSITIONING,
  ],
};

/** A component as one readable line: its name, then the source text in order. */
function componentLine(component: PillarComponent): string {
  const text = [component.lead, ...(component.points ?? []), component.note].filter(Boolean).join(" ");
  return `${component.name} — ${text}`;
}

/** "Survival, month-to-month, …" — the source text's sentence case. The first
 *  item keeps its capital; later items drop theirs unless they open with an
 *  acronym such as "AI". */
function sentenceCaseList(items: readonly string[]): string {
  return items
    .map((item, index) => (index === 0 ? item : item.replace(/^[A-Z](?=[a-z])/, (letter) => letter.toLowerCase())))
    .join(", ");
}

export const CATEGORIES = [
  {
    name: "Founder-Led Operations",
    slug: "founder-led-operations",
    desc: "Practical thinking on founder dependency, operating systems, team ownership, and applied AI for UAE SMEs.",
  },
] as const;

export const ARTICLES: Article[] = [
  {
    slug: "building-beyond-founder-dependency",
    title: "Building Beyond Founder Dependency",
    metaTitle: "Building Beyond Founder Dependency",
    description: "How founder-led UAE SMEs can spot dependence on the founder and strengthen systems, ownership, visibility, and consistent execution.",
    category: "Founder-Led Operations",
    categorySlug: "founder-led-operations",
    publishedAt: "2026-07-23",
    updatedAt: "2026-12-18",
    excerpt: "Founder dependency is an operating pattern. Learn how to observe it and where to begin building a more independent business.",
    author: AUTHOR,
    intro: [
      "Founder dependency is not a character flaw and it is not solved by telling a founder to delegate more. It is an operating pattern: decisions, knowledge, customer relationships, or recovery work still return to one person because the business has not yet made them visible, repeatable, and owned.",
      "The first useful question is not whether the founder works hard. It is where the business waits for them, what information only they can interpret, and which standards change when they are absent.",
    ],
    founderTrap: {
      heading: "What founder dependency looks like",
      body: "The pattern usually shows up in observable ways: approvals are delayed, important knowledge lives in people rather than systems, urgent firefighting displaces planned work, and execution varies depending on who is involved. These symptoms are signals to investigate, not proof of a single root cause.",
    },
    theFix: {
      heading: "What to examine next",
      body: "A practical response turns dependency into a visible operating question. Each area below helps move responsibility from individual memory into a business that can be understood, managed, and improved.",
      stages: [
        {
          n: "01",
          name: "Make the dependency visible",
          body: "List recurring decisions, approvals, exceptions, and customer moments that still wait for the founder. Look for the work that stops, slows, or becomes uncertain when the founder is unavailable.",
          practice: ["Review a normal week and record every decision that could not move without the founder.", "Ask team members where they need clarification most often before continuing work."],
        },
        {
          n: "02",
          name: "Clarify ownership and decision rights",
          body: "For the work that should not rely on the founder, make the accountable role, expected standard, and escalation point clear. Ownership works when people know what they may decide and when they need support.",
          practice: ["Choose one repeated workflow and write down its accountable owner.", "State the few decisions that role can make without seeking approval."],
        },
        {
          n: "03",
          name: "Create useful operating visibility",
          body: "A founder should not need to chase people for basic business status. Simple management rhythms, KPIs, and current workflow information make progress and issues visible early.",
          practice: ["Agree a short weekly view of work in progress, blockers, and decisions needed.", "Keep information in one accessible place rather than in private messages or memory."],
        },
        {
          n: "04",
          name: "Apply AI where it improves the system",
          body: "Automation and AI can improve capacity, speed, or visibility when there is a clear process and an accountable owner. They do not replace the need for role clarity, standards, and management attention.",
          practice: ["Start with a repeated, stable task that creates avoidable manual effort.", "Define the human review point before automating a decision or communication."],
        },
      ],
    },
    payoff: {
      heading: "A business with more than one operating center",
      body: "The aim is not to remove the founder from the business. It is to make founder involvement more intentional: direction, high-value decisions, and leadership rather than continual operational rescue.",
      pullQuote: "The strongest operating systems make good work easier to see, own, and repeat.",
    },
    cta: {
      heading: "Start with a practical view of your business.",
      body: "Book a conversation to begin identifying where the business may still be relying too heavily on you.",
    },
  },
  {
    /* Built only from the owner's "Building a Successful and Scalable Business"
       text, via the shared framework source. No facts are added. */
    slug: "building-a-successful-and-scalable-business",
    title: "Building a Successful and Scalable Business",
    metaTitle: "Building a Successful and Scalable Business",
    description:
      "The intent shift, the core objective, the Three Core Pillars of Scalability, and the guiding principle behind a successful and scalable business.",
    category: "Founder-Led Operations",
    categorySlug: "founder-led-operations",
    publishedAt: "2026-12-18",
    updatedAt: "2026-12-18",
    excerpt:
      "A scalable business starts with an intent shift, then rests on three integrated pillars: committed & competent teams, simple & sustainable AI systems, and profitable & magnetic strategies.",
    author: AUTHOR,
    intro: [
      INTENT_SHIFT.lead,
      `From: ${sentenceCaseList(INTENT_SHIFT.from)}.`,
      `To: ${sentenceCaseList(INTENT_SHIFT.to)}.`,
    ],
    founderTrap: {
      heading: "Core objective",
      body: CORE_OBJECTIVE.lead,
      points: [...CORE_OBJECTIVE.points],
    },
    theFix: {
      heading: "The Three Core Pillars of Scalability",
      body: `${PILLARS_LEAD} ${PILLARS_CLOSING}`,
      practiceLabel: "Components",
      stages: PILLARS.map((pillar) => ({
        n: pillar.number,
        name: pillar.name,
        body: pillar.summary,
        practice: pillar.components.map(componentLine),
      })),
    },
    payoff: {
      heading: "Guiding principle",
      body: GUIDING_PRINCIPLE.steps.map((step) => step.name).join(" → "),
      points: GUIDING_PRINCIPLE.steps.map((step) => step.line),
      pullQuote: GUIDING_PRINCIPLE.sequence.join(" → "),
    },
    cta: {
      heading: "Talk through what to fix first.",
      body: "Book a conversation. We agree what to fix first, then work across the pillars.",
    },
  },
];

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}

export function getArticlesByCategory(categorySlug: string): Article[] {
  return ARTICLES.filter((article) => article.categorySlug === categorySlug);
}

export function articleFullText(article: Article): string {
  return [
    article.title,
    ...article.intro,
    article.founderTrap.heading,
    article.founderTrap.body,
    ...(article.founderTrap.points ?? []),
    article.theFix.heading,
    article.theFix.body,
    ...article.theFix.stages.flatMap((stage) => [stage.name, stage.body ?? "", ...(stage.practice ?? []), stage.ask ?? ""]),
    article.payoff.heading,
    article.payoff.body,
    ...(article.payoff.points ?? []),
    article.payoff.pullQuote,
    ...(article.whereToStart ? [article.whereToStart.heading, ...article.whereToStart.body] : []),
    article.cta.heading,
    article.cta.body,
  ].join(" ");
}

export function getReadingTime(article: Article): number {
  return readingTimeMinutes(articleFullText(article));
}
