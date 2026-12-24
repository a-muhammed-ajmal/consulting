# Website

**The public website specification for Muhammed Ajmal Consulting.**

Document ID: WEB · Version 1.1

## 1. Governing authority

Apply sources in this order when content, product, or presentation
decisions conflict:

1.  Explicit approved owner direction for the current release.

2.  ANCHOR — positioning, offer, framework register, claims governance.

3.  WEB — this document, for the public website.

4.  PRODUCT — the offer, and the retired Business Health Check kept as a
    historic instrument record.

5.  DESIGN — colors, typography, components, accessibility.

6.  The deployed codebase — implementation facts, technical patterns,
    verified configuration.

No document inside the repository, no published page, and no historic
result may override a higher authority.

The internal delivery sequence defined in ANCHOR is not a public
framework and never appears in public copy.

## 2. Purpose and positioning

Muhammed Ajmal is a Business Consultant based in Dubai, United Arab
Emirates.

The site helps SMEs understand what a successful and scalable business
needs, and invites a conversation when there is a real need.

Positioning statement, used exactly: *I help SMEs build a successful and
scalable business by implementing profitable & magnetic strategies,
simple & sustainable AI-powered systems, and committed & competent
teams.*

The public promise is the mechanism, not a guaranteed result. The site
must not promise revenue, profit, percentage improvement, or guaranteed
growth. "Grows predictably" appears only as part of the stated core
objective in ANCHOR §9, never as a promise.

Applied AI is part of the second pillar and is added only after the
process is clear. People review AI output and make the final decisions.
It is never a substitute for process design.

The primary audience is founder-led UAE businesses that can approve
operating changes through a founder decision-maker and sit broadly
within the practice's revenue, team, and operating-age profile.
Target-profile language is a qualification guide, never a public
guarantee or an exclusionary claim.

## 3. Public intellectual property

The site presents one framework: the **Three Core Pillars of
Scalability** with its guiding principle, defined in ANCHOR §10.

- **Committed & Competent Teams**
- **Simple & Sustainable AI Systems**
- **Profitable & Magnetic Strategies**

Guiding principle: Owner-driven → System-driven → Team-enabled, then
Strategy → Systems → Execution.

Pillar names, component names, and their wording come from ANCHOR §10
only. The site reads them from one source, `src/lib/scalability.ts`, so
a page cannot drift from another.

The four frameworks retired on December 18, 2026 never appear in public
copy. Offers are not frameworks. Strategy, systems, people, and applied
AI are areas of work, not framework names.

## 4. Route register

| **Route**                   | **Purpose**                                                        |
|-----------------------------|--------------------------------------------------------------------|
| /                           | Home                                                               |
| /about                      | Muhammed Ajmal and the delivery approach                           |
| /services                   | The Three Core Pillars of Scalability and how we start             |
| /contact                    | Inquiry form, conversation booking, and WhatsApp                   |
| /insights                   | Articles index                                                     |
| /insights/\[slug\]          | Individual article                                                 |
| /insights/category/\[slug\] | Category-filtered index                                            |
| /privacy                    | Privacy policy                                                     |
| /unsubscribe                | Newsletter unsubscribe confirmation                                |
| /admin                      | Protected internal administration — not a public marketing surface |

Four retired paths return HTTP 308 to `/`:

| **Retired path** | **Redirects to** |
|-----------------|---------------|
| `/diagnostic` | `/` |
| `/diagnostic/fdi` | `/` |
| `/results` | `/` |
| `/results/fdi` | `/` |

The redirects are permanent and live in `next.config.ts`. No retired path
is in the sitemap, and no public component links to one.

One moved article returns HTTP 308 to its current URL:

| **Old path** | **Redirects to** |
|-----------------|---------------|
| `/insights/founder-trap` | `/insights/building-beyond-founder-dependency` |

The old path is not in the sitemap, and no public component links to it.

One fallback exists and is not a route:

| **Fallback**  | **Serves**                                                     |
|---------------|----------------------------------------------------------------|
| `not-found.tsx` | Any unmatched path — HTTP 404 |
| `error.tsx` | An unhandled render error in a public route segment — HTTP 500 |

The fallback is noindex, absent from the sitemap, and absent from navigation. It is not a landing surface: it carries no offer, no lead capture, and no claim. It returns the visitor to a registered route.

The public site exposes no quiz API, no /api/submit route, no
feature-flag fallback, and no AI-generated report path. Protected
administrative access to stored historic records remains available.

## 5. Navigation, footer, and calls to action

Main navigation contains exactly: Approach (/#pillars), Services
(/services), Insights (/insights), About (/about), Contact (/contact).

The single primary CTA label is exactly **Book a Conversation →** and its
destination is /contact. The visual button may render the arrow glyph;
its accessible name retains the complete label. Desktop and mobile use
identical wording on every public route.

The site renders no fixed or sticky CTA bar at any viewport width. Calls
to action stay inside the normal document flow on desktop, tablet, and
mobile.

The footer repeats the core navigation, Privacy, the Book a Conversation
CTA, and this descriptor: *Helping SMEs build a successful and scalable business — based in Dubai, United Arab Emirates.*
It closes with two icon links, WhatsApp (where configured) and LinkedIn,
over a decorative Dubai skyline.

The footer newsletter is factual and opt-in. It must not imply a
delivery frequency or content volume that has not been approved. A new
subscriber receives a transactional confirmation email with the subject
**You are subscribed** and a working unsubscribe link. A genuinely new
subscriber also triggers a one-line owner notification with the subject
**New newsletter subscriber**. Reactivating a previously unsubscribed
address sends the subscriber confirmation again. Re-submitting an address
that is already actively subscribed succeeds without sending either email
again.

Where a business WhatsApp number is configured, **Message on WhatsApp**
may appear as a secondary link. Its prefilled message is exactly: *Hi
Ajmal, I'd like to talk about building a successful and scalable
business.*

**Conversation booking.** The booking control on /contact opens the
configured Calendly event at
`https://calendly.com/muhammed-ajmal-consulting/operating-conversation`.
It is a conversation to agree what to fix first. It is not free
consulting, an audit, or a diagnosis. The event's own description is
edited in Calendly, outside this repository, and must not direct anyone
to the retired Business Health Check.

## 6. The offer on the site

One simple offer. No stages and no menu. The offer is defined in
ANCHOR §8 and PRODUCT.

How we start:

1.  **Book a conversation.**

2.  **Agree what to fix first.**

3.  **Work across the pillars.**

Pricing is never published. Public copy says exactly **Contact for
pricing.** No stage names, prices, fees, durations, or timelines appear
on any public page.

## 7. Retired public routes

The Business Health Check, its result pages, and its public API were
removed from the site on December 18, 2026. Section 4 lists the four
retired paths and their redirects.

Historic Business Health Check data stays stored. The instrument code
in `src/lib/fdi/`, its tests, and the protected admin views of historic
sessions remain working. PRODUCT holds the instrument as a historic
record. No historic version, session, table, row, or migration is
deleted, migrated, rescored, or edited.

Privacy discloses the historic data in the past tense: what was
collected, that collection ended on December 18, 2026, and the
retention schedule that still applies to it.

## 8. Page requirements

### Home — /

Reading order: hero · the intent shift · core objective · guiding
principle · the Three Core Pillars (section id `pillars`) · who it is for
· closing Book a Conversation CTA.

Required hero: **Build a successful and scalable business.** The support
line is the positioning statement in section 2, word for word. Primary
CTA **Book a Conversation →**; secondary **See the approach** → /#pillars.

The pillars section shows the three pillars with their components in
short form, then: *Each pillar reinforces the others. A weakness in one
creates friction across all.*

The target-profile revenue line uses the full wording **AED 1,000,000 to
AED 10,000,000**; abbreviations such as AED 1M–10M are not used.

Primary sector language names trading and distribution, real estate and
property services, and specialty contracting and technical services.
These acquisition sectors do not redefine client qualification in
ANCHOR §3.

Do not render score-like graphics, index meters, fabricated readings, or
band names.

### Services — /services

One section per pillar, using only ANCHOR §10 text, in this order:
Committed & Competent Teams, Simple & Sustainable AI Systems, Profitable
& Magnetic Strategies. The AI Integration component states: *People
review AI output and make the final decisions.*

Then **How we start** — book a conversation, agree what to fix first,
work across the pillars — and **Contact for pricing.** No stages, prices,
or timelines. Ends with the Book a Conversation CTA.

### Contact — /contact

The page provides three contact mechanisms: a working inquiry form, a
conversation booking control, and WhatsApp where configured. It does not
present a menu of standalone services, advertise a free consultation,
or ask visitors to complete anything first.

The inquiry form uses US English and the heading **Send an inquiry**. The
submit button is **Send Inquiry**. The inquiry-type field contains exactly
four reasons for contact:

- Committed & Competent Teams
- Simple & Sustainable AI Systems
- Profitable & Magnetic Strategies
- Something else

Inquiries stored under a retired inquiry type keep their readable label
in admin and notifications. New submissions with a retired type are
rejected.

The target-profile revenue wording is **AED 1,000,000 to AED 10,000,000**.

On submission, the inquiry must be stored before the internal notification
is attempted. The notification uses the visitor's submitted email as the
Reply-To address and displays the readable inquiry label rather than an
internal stored code. The notification body includes a direct mail link to
the visitor. Notification delivery outcome is recorded separately from the
inquiry itself: `email_sent` is true only after Resend accepts the
notification; `email_error` records the rejection message when sending
fails. A notification failure does not delete the stored inquiry and does
not ask the visitor to resubmit an inquiry that was already captured.

The booking section is headed **Book a conversation** and opens the
configured Calendly event. It does not claim that the conversation is
free consulting, an audit, a diagnosis, or a strategy session.

### About — /about

Title: **Business Consultant**. The positioning lines use the
positioning statement in section 2. The factual biography, credentials,
principles, and working approach stay as approved.

Invents no qualifications, testimonials, client results, logos,
certifications, or geographic claims beyond approved factual identity
and location.

### Insights — /insights, article, and category routes

Insights teach operating problems and mechanisms before inviting a
conversation. Every call to action is **Book a Conversation →**.

Article metadata, dates, author identity, categories, summaries, read
times, and calls to action are factual and come from the article
registry. Do not invent article counts, readership, business results, or
authority signals.

The article **Building a Successful and Scalable Business** is built only
from ANCHOR §10 text, read from `src/lib/scalability.ts`. It adds no
facts.

**Approved type exception.** Article body copy on /insights/\[slug\]
renders at 16px on mobile rather than the 14px site ceiling. This is the
only sustained-reading surface on the site and the exception is
deliberate. The token change and its audit exception are defined in
DESIGN. No other route may claim this exception.

### Privacy — /privacy and unsubscribe — /unsubscribe

Privacy content describes the actual data collected, processors,
cross-border processing, retention, contact channel, and rights. It
describes the historic Business Health Check data in the past tense, as
the "12-question self-assessment", without the retired offer name:
collected until December 18, 2026, no longer collected, still stored
under the retention schedule. Review it whenever processors, retention,
consent, or data practices change.

The implemented application-retention schedule is: incomplete FDI attempts,
30 days; completed FDI sessions, contact inquiries, and historic diagnostic
leads, 24 months from submission; unsubscribed newsletter rows, 30 days;
expired admin sessions, immediately eligible for deletion; rate-limit rows,
two days. Supabase, Resend, Vercel, Cloudflare, and Calendly are disclosed as
service providers according to their actual roles in the deployed flow.

The policy names Federal Decree-Law No. 45 of 2021. It does not cite an
executive regulation unless that instrument has been verified from an
authoritative UAE source.

The unsubscribe route is factual, handles valid, invalid, and error
states, and is noindex. A valid unsubscribe sets the subscriber's
`unsubscribed_at` state. Invalid tokens resolve to the invalid state rather
than changing subscriber data. Newsletter database write errors are
checked explicitly; a failed write returns a failure response and the
subscriber UI must not display a successful subscription.

### Not found and error fallback

Factual and brief. States that the page does not exist, offers Home and
Book a Conversation as the two ways forward, and may list registered
routes as likely destinations. The error boundary states that something
failed and offers a retry.

Neither surface invents a reason, apologises at length, captures an
email, or presents an offer. Both use the standard page shell so a
visitor who lands there is still on the site.

### Administration — /admin and protected subroutes

Password- and cookie-protected internal tools provide access to historic
Founder Dependency Index sessions, stored inquiries, and historic lead
records. They are not public marketing pages, are noindex, do not appear in
the sitemap, and are not linked from public navigation.

The browser holds the random admin bearer token only in a secure,
HTTP-only, same-site cookie. The database stores its SHA-256 digest, and
sign-out revokes that digest before clearing the cookie. Login rate limiting
fails closed if its database guard is unavailable. Failed admin data queries
render an explicit error state and are never presented as an empty pipeline.

The protected inquiries surface shows stored contact inquiries and their
notification-delivery state. Failed notifications are surfaced before
successful or unrecorded historic rows so follow-up risk is visible.

Historic lead records created under superseded diagnostic logic may be
retained, but they must be clearly treated as legacy data. Historic
percentage "health" values and historic constraint labels are not Founder
Dependency Index results and must never be interpreted under the current
Business Health Check rules. FDI sessions keep the PRODUCT terminology
and the version stamps recorded on them.

Internal diagnostic labels and database fields used in administration are
not public copy.

## 9. Design

DESIGN is the single specification for colors, typography, spacing,
components, and accessibility. globals.css is the implementation truth;
DESIGN documents it.

This document does not repeat hex values, font sizes, or token names.
Where a page requirement above depends on a visual rule, it names the
rule and points here.

Two site-level requirements sit above any component choice:

- Figtree is the entire web-font budget — one face for headings,
  titles, display, body, UI, and small text. No second face.

- Every page maintains one h1, semantic heading order, visible keyboard
  focus, 44px minimum icon-control targets, no horizontal overflow at
  320px, usability at 200% zoom, reduced-motion support, accessible
  error states, and 4.5:1 text contrast.

## 10. Technical and content standards

The site uses Next.js App Router, TypeScript strict mode, React,
Tailwind CSS v4 tokens in globals.css, Supabase server-side access,
Resend email delivery, React Hook Form with Zod validation, native CSS
motion, and Lucide icons.

Prefer server components. Keep client boundaries small. Public browser
code never receives Supabase service-role credentials.

Every route receives the configured Content Security Policy, clickjacking,
MIME-sniffing, referrer, permissions, DNS-prefetch, and transport-security
headers. The policy permits only the origins required by the site and its
configured Calendly, Vercel Analytics, and Cloudflare Web Analytics
integrations.

The public quiz no longer issues FDI session tokens. The signing code in
`src/lib/fdi-server/` and `FDI_SESSION_SIGNING_SECRET` remain with the
historic instrument record and are not used by any public route.

The production Calendly destination is provided through
`NEXT_PUBLIC_CALENDLY_LINK`. Because `NEXT_PUBLIC_` values are embedded in
the client bundle at build time, changing this booking value requires a
new deployment before visitors receive it.

Newsletter persistence is insert-first, not upsert: the route attempts an
insert, treats a Postgres unique-violation (`23505`) as the signal that
the address already exists, then reads the existing row and reactivates
it if unsubscribed. This lets the route distinguish a genuinely new
subscriber from an existing one before deciding which notification
emails to send — a plain upsert cannot make that distinction. It must
inspect the returned error object at each step before reporting success.
Contact persistence must likewise inspect database results. Transactional
email delivery through Resend is treated as a separate operation from
successful database persistence; send failures are recorded rather than
silently discarded, and never reverse a successful subscription.

Database migrations must target the production website project explicitly.
Do not infer the production project from whichever Supabase connector is
currently attached to an agent session.

Use US English spelling and date order — for example, August 21, 2026.

Do not publish raw implementation terms, inactive route names, database
field names, or version labels in customer-facing copy unless the
version context is specifically required.

Use truthful JSON-LD for Person, ProfessionalService, the Three Core
Pillars service catalog, and articles where relevant. Do not publish aggregate ratings,
reviews, customer counts, prices, employee counts, certifications,
testimonials, client logos, or performance statistics unless approved
and verifiable.

## 11. Publishing checklist

Run before every release.

- The four retired paths — /diagnostic, /diagnostic/fdi, /results, and
  /results/fdi — return HTTP 308 to `/`, and none is in the sitemap.

- /insights/founder-trap returns HTTP 308 to
  /insights/building-beyond-founder-dependency, and only the new URL is
  in the sitemap.

- No public page, metadata field, JSON-LD block, or the Open Graph image
  names the Business Health Check, a retired framework, or a stage of
  the retired five-stage path.

- Every primary CTA reads **Book a Conversation →** and opens /contact,
  identically on desktop and mobile.

- /services presents the three pillars from ANCHOR §10, How we start,
  and **Contact for pricing.** No price, stage, or timeline appears.

- No historic session record has changed. `src/lib/fdi/` and its tests
  pass, and the protected admin views of historic sessions load.

- /contact presents a working inquiry form with the four approved inquiry
  reasons, a working conversation booking control, and WhatsApp only when
  a valid configuration is present.

- A stored inquiry remains stored if the owner notification fails;
  `email_sent` and `email_error` record the send outcome, Reply-To resolves
  to the visitor, and the readable inquiry label appears in the
  notification.

- A fresh newsletter subscription stores successfully, sends the
  subscriber confirmation and owner notification, and includes a working
  unsubscribe link. An already-active resubmission sends no duplicate
  emails. A forced database-write failure does not display subscription
  success.

- No fixed or sticky CTA bar appears on any route or viewport.

- `/admin` and protected admin subroutes remain authenticated, noindex,
  absent from the sitemap, and absent from public navigation.

- No AI-generated report path, no public quiz API, no public /api/submit,
  no feature-flag fallback.

- No invented index meter, band name, price, or performance claim.

- npm run audit:type passes — responsive type scale, mobile overflow,
  and global font-family checks, including the /insights/\[slug\]
  exception.

- Lint, coverage, production build, browser type audit, and route checks
  all pass.

- Release verification uses the canonical live production URLs directly.
  Search-engine snippets and cached crawls may lag behind deployment and
  are not treated as proof that the current live page is wrong. Where a
  stale indexed copy remains after a verified release, request reindexing
  rather than rebuilding a compliant live page.

## 12. Current implementation status

As of December 18, 2026, the release presents the Three Core Pillars of
Scalability as the single public framework and a conversation as the
single entry point. The Business Health Check, its result pages, and its
public API are removed; their four paths redirect to `/`. Contact,
newsletter, conversation booking, protected administration, site-wide
security headers, hashed and revocable admin sessions, and the
application-data retention job carry over unchanged.

Open item outside this repository: the Calendly event description is
edited in Calendly and must stop referring to the Business Health Check.

Completed website work is not reopened as planning work unless a new
verified defect, approved owner change, processor/data-practice change, or
registered product change requires it.

END OF WEBSITE
