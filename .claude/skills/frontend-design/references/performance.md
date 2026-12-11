# Performance Targets

## Core Web Vitals

- **LCP** < 2.5s — optimise the critical rendering path. Lexend and Figtree load via `next/font/google`, which self-hosts and avoids FOUT.
- **CLS** < 0.1 — always give images explicit `width`/`height`, and reserve space for content that arrives late.
- **INP** < 200ms — the responsiveness metric that replaced FID. Avoid main-thread tasks over 50ms; break up heavy client work.

## Font Loading

Two typefaces, loaded once in `src/app/layout.tsx`:

```ts
import { Lexend } from 'next/font/google';
import { Figtree } from 'next/font/google';

const lexend = Lexend({ variable: '--font-lexend', subsets: ['latin'], display: 'swap' });
const figtree = Figtree({ variable: '--font-figtree', subsets: ['latin'], style: ['normal','italic'], display: 'swap' });
```

`--font-heading`, `--font-display`, and `--font-mono` resolve to `var(--font-lexend)`; `--font-body` and `--font-sans` resolve to `var(--font-figtree)`. Never add a `<link>` to Google Fonts and never a CSS `@import` — `next/font` self-hosts and eliminates the round-trip. Two families are the whole budget — do not add a third. Both load as variable files: Google serves one file per style whatever weights are named, and a `weight` list combined with Figtree italic fails the Turbopack build. The 500 body ceiling is enforced by `npm run audit:type`, not by the loaded set.

## Rendering

- **Default to Server Components.** Every `"use client"` boundary ships JavaScript; keep them small and pushed to the leaves.
- Fetch on the server where possible rather than in a client effect.
- Give routes explicit loading and error boundaries.
- Avoid making a whole page a Client Component for one interactive control.

## Optimization Rules

- **Images**: `next/image` for all production images, WebP/AVIF, `loading="lazy"` off-screen, explicit dimensions.
- **Animations**: `transform` and `opacity` only — never `width`, `height`, `top`, `left`, or any layout-triggering property. The `transition: all 200ms` on `.hover-lift` / `.card-interactive` is safe because only transform, shadow, border and colour change on those elements — do not extend it to something whose layout properties move.
- **Transitions**: keep UI feedback at `--dur-1` (120ms) or `--dur-2` (200ms); nothing over `--dur-4` (650ms). `prefers-reduced-motion` is handled globally in `globals.css`.
- **`backdrop-filter` is expensive.** `.glass-panel` is fine for a handful of panels; do not blanket a long list with it. Same for `.orb` — two blurred radials per section is the budget.
- **Layout thrashing**: never read and write DOM style in the same loop; batch reads before writes.

## Bundle

- **No animation library.** Motion is native CSS, including the scroll-driven `animation-timeline` effects already in `globals.css`.
- **No icon sets beyond `lucide-react`** — it tree-shakes per icon. Import named icons, never the barrel.
- **No utility-heavy dependencies** (lodash, moment) — use native JS and `Intl`.
- Audit before adding anything: a dependency needs a functional reason, not a convenience one.
