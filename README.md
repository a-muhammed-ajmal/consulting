# Muhammed Ajmal Consulting

The public website of Muhammed Ajmal, Business Consultant, based in Dubai,
United Arab Emirates.

The site presents the **Three Core Pillars of Scalability** — committed &
competent teams, simple & sustainable AI systems, and profitable & magnetic
strategies — and one entry point: book a conversation through /contact.
Pricing is not published.

The former Business Health Check was retired from the site on December 18,
2026. Its paths redirect to `/`; its historic sessions stay stored and
viewable in the protected admin area.

---

## Governance

Product behaviour is governed by four documents. Cross-reference them by
**Document ID**, never by filename. The register is closed at four — new
governing content is added to an existing document, never to a new one.

| ID | File | Governs |
| :---- | :---- | :---- |
| ANCHOR | `docs/ANCHOR.md` | Positioning, clients, sectors, the offer, the Three Core Pillars of Scalability, claims. **Locked — never edit.** |
| PRODUCT | `docs/PRODUCT.md` | The offer, and the retired Business Health Check instrument kept as a historic record |
| WEB | `docs/WEBSITE.md` | Public routes, navigation, pages, publishing |
| DESIGN | `.claude/skills/frontend-design/SKILL.md` | Colors, typography, components, accessibility |

Engineering rules live in `AGENTS.md`. `CLAUDE.md` is a pointer file.
`.claude/commands/ship.md` is the release procedure. `AGENT-RULES.md` is
how an agent works with all of the above.

`src/lib/website-specification.test.ts` scans the whole governance surface
on every CI run and fails on prohibited language.

---

## Stack

| Layer | Choice |
| :---- | :---- |
| Framework | Next.js 16.3.4 — App Router, React 19 |
| Language | TypeScript 5, strict |
| Styling | Tailwind CSS v4 — no config file; theme lives in `@theme {}` inside `globals.css` |
| Database / Auth | Supabase (`@supabase/supabase-js`, `@supabase/ssr`) |
| Email | Resend + `@react-email/components` |
| Forms | `react-hook-form` + `zod` |
| Icons | `lucide-react` |
| Motion | Native CSS only — no animation library |
| Design audit | `playwright-core`, driving an installed Chrome |

Typography is a single face loaded through `next/font/google`:
Figtree for headings, display, body, UI, and small text, with
body-role weight capped at 500. Mobile ceilings are
strict: below 768px no heading exceeds 24px and no body copy exceeds
14px. The one approved exception is article body on `/insights/[slug]`,
which opens to 16px — see DESIGN §1.

---

## Setup

```bash
npm ci
```

Copy `.env.example` to `.env.local` and fill it in. The Calendly URL is
required; the WhatsApp number is optional and hides the secondary message
route when omitted.

```bash
npm run dev
```

---

## Validation

Run all four before shipping. `/ship` runs them in this order.

| Command | Checks |
| :---- | :---- |
| `npm run lint` | ESLint |
| `npm run test:coverage` | Jest with coverage. The FDI scoring engine, band logic, and rounding are held at 100% |
| `npm run build` | Production build |
| `npm run audit:type` | Drives a real browser over every route at 375 / 320 / 1920px and asserts the rendered type ceilings, the font family, and no horizontal overflow at 320px |

`audit:type` is the only check that can catch an inherited font size, so run
it rather than reading the CSS.

---

## Project stats

| Metric | Count |
| :---- | :---- |
| Tests | 432 passing (43 suites), 79.51% statement coverage |
| DB tables | 8 |
| Migrations | 7 |
| Routes | 15 page routes, 6 API route handlers |

---

## The retired instrument

The Business Health Check took its last session on December 18, 2026. It is
kept as a historic record. `FDI-1.1` was the last active version, with
question set `FDI-QS-1.1` and qualification configuration `FDI-QF-2.1`.
Every session stamped five version keys and resolves through the versions
stamped on it.

`FDI-1.0` is historic-only and remains resolvable. Six completed sessions
carry that stamp and were delivered by email. Its configuration, question
set, golden fixture, and reproducibility test are kept in
`src/lib/fdi/` and must never be migrated, rescored, or deleted — a
committed golden fixture fails CI if any stored score would change.

Full definitions in PRODUCT, Part A.
