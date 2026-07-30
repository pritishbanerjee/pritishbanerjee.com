# Executive Website — Phase 0 (Foundation)

Personal executive/recruiter-facing site built with Astro, Tailwind CSS v4,
TypeScript and MDX. This README documents what Phase 0 built, the
conventions every future phase must follow, and what remains before the
site is content-complete.

This is not a portfolio or agency site. It is the executive brand site of
one person, aimed at senior international SEO/growth leadership roles. The
full frozen information architecture, content strategy and design system
this implementation follows was agreed before any code was written; this
README covers the engineering side of that agreement (what exists, how
it's organized, and the conventions to keep it maintainable). Anyone
picking this up without that background should treat this file as the
source of truth for how the code is structured, and ask before deviating
from a documented convention rather than assuming it was accidental.

## Status

Phase 0 (Foundation / Core Shell) is complete: project scaffold, design
tokens, layouts, reusable components, SEO/GEO infrastructure, and
deployment config. **No content pages exist yet** — Home, About, Interactive
Resume, Case Studies, Insights, Testimonials and Contact are explicitly out
of scope for this phase and are built in Phase 2 onward.

The only route in `src/pages/` right now is a temporary placeholder
`index.astro`, which exists solely to prove the build/deploy pipeline works
end-to-end. It will be fully replaced in Phase 2 — do not build on top of
it, and do not treat its markup as a style reference for the real homepage.

## Tech stack

| Concern | Choice | Why |
|---|---|---|
| Framework | Astro 7 | Zero-JS-by-default static output — the biggest lever for Core Web Vitals |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) | CSS-first config, no separate `tailwind.config.*` file |
| Content | Astro Content Collections (Content Layer API, `glob()` loader) | Type-safe frontmatter, validated at build time |
| Long-form format | MDX | Lets case studies/insights embed a small, fixed set of real components (metric cards, callouts, timelines) instead of plain prose |
| Language | TypeScript (strict) | Type safety across data, schema builders, components |
| Hosting | Hostinger (static files) | See "Deployment" below |
| CI/CD | GitHub Actions → FTP deploy | See `.github/workflows/deploy.yml` |

No UI framework (React/Vue/Svelte) is installed. All interactivity (theme
toggle, mobile nav) is plain `<script>` tags bundled by Astro — no
client-side hydration islands exist in this codebase, and none should be
added without a real justification for the JS cost.

## Getting started

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # astro check && astro build -> dist/
npm run preview   # serve the production build locally
```

Node 20+ required (`.nvmrc` pins 22, matching what CI uses).

**If an `<Image>` renders as a broken icon (alt text visible, image itself
not loading) after `npm install`:** `sharp` (Astro's default image
processing library) ships platform-specific prebuilt binaries and can fail
to install silently on some setups, particularly Windows. It's pinned as an
explicit dependency here (not left as Astro's own optional dependency) so a
failed install surfaces as a real `npm install` error instead of a silently
broken image at runtime — if you hit this, delete `node_modules` and
`package-lock.json` and reinstall; if it still fails, see
[sharp's installation troubleshooting](https://sharp.pixelplumbing.com/install).

## Project structure

```
src/
  content.config.ts        # Content collection schemas (Content Layer API)
  content/
    case-studies/           # empty in Phase 0 — .gitkeep only
    insights/
    testimonials/
    certifications/
  components/
    layout/                 # Header, Footer, Nav, Breadcrumbs, SkipLink, ThemeToggle
    ui/                      # Button, Badge, Card, Tag, Divider — primitives, no collection awareness
    seo/                     # SEOHead, JsonLd
    mdx/                     # The sanctioned MDX component vocabulary (see below)
  layouts/
    BaseLayout.astro         # <html>/<head>/Header/Footer shell, theme script, SEOHead
    InsightLayout.astro      # Wraps Insights: TL;DR block, breadcrumbs, Article schema
    CaseStudyLayout.astro    # Wraps Case Studies: Executive Summary + Results rendered
                              #   from frontmatter in a FIXED order (see below)
  data/
    site.ts                  # SINGLE source of truth for name/title/social links
    nav.ts                   # SINGLE source of truth for nav links (primary + footer)
    seo-defaults.ts
    schema/                  # JSON-LD builder functions (person, breadcrumb, article)
  lib/
    utils.ts, reading-time.ts, related-content.ts
  pages/
    index.astro               # TEMPORARY scaffold placeholder — see Status
    rss.xml.ts, llms.txt.ts    # Generated from live content collections
  styles/
    global.css                # Design tokens (@theme), dark mode, .content-body styles
public/
  robots.txt, favicon.svg
.github/workflows/deploy.yml
```

## Design tokens

All color/typography/radius tokens live in `src/styles/global.css` under a
Tailwind v4 `@theme` block — there is no `tailwind.config.*` file in this
project (Tailwind v4 is CSS-first). Light theme is the `@theme` default;
`.dark` overrides the same CSS custom properties, so every `bg-surface`,
`text-ink`, `border-border`, etc. utility automatically respects whichever
theme is active — components never branch on theme in markup.

**Two placeholders that must be resolved before Phase 2 content work:**
- `--color-accent` — a placeholder blue. Swap for the confirmed brand color.
- `--font-sans` / `--font-mono` — currently system-stack fallbacks. Swap in
  the licensed/self-hosted variable fonts once chosen (self-hosted
  strongly preferred over a Google Fonts CDN for performance/privacy).

There is one deliberate second color, `--color-error`, used only by form
validation states (see Forms below) — not a second brand/decorative
accent. Two more theme tokens define layout widths: `--max-width-shell`
(1120px, the page-level width used by `<Container />`) and
`--max-width-prose` (72ch, long-form reading width).

## Design system reference (`/design-system`)

`src/pages/design-system.astro` renders every component on one page —
color tokens, typography, buttons, cards, badges, tags, callouts, metric
cards, screenshot frames, timelines, tables, code blocks, and forms.
Run `npm run dev` and open `/design-system` to review changes, or to see
what's available before building a new page.

It's a real route (this is a fully static site with no SSR adapter, so
there's no way to make a page dev-only and have it vanish from the
production build), but it's harmless in production: `noindex` is set on
it, and it's excluded from the sitemap via the `filter` option in
`astro.config.mjs`. It ships as an unlinked static file — not ideal, but
an honest tradeoff rather than fighting the static-build model.

## Typography and layout primitives

A few shared classes exist specifically so pages compose consistent type
instead of each one reinventing "small uppercase label" or "page heading."
Use these instead of repeating the underlying utilities:

| Class | Use for |
|---|---|
| `.h1` | Page-level heading (responsive: scales up at `sm:`) |
| `.section-heading` | Mid-weight subsection heading (Key Takeaways, Executive Summary, Continue Exploring) |
| `.eyebrow` / `.eyebrow-accent` | Small uppercase mono label (category kickers, field labels, Results/Tools Used markers) |
| `.text-link` | Standalone inline link outside prose (prose links are styled separately in `.content-body`) |
| `.data-table` | Table styling outside `.content-body` (shares rules with prose tables via a grouped selector) |

`<Container width="shell" | "prose" />` (`src/components/layout/Container.astro`)
is the single source for page-level max-width + horizontal padding. Header,
Footer, the placeholder homepage, and both content layouts all use it —
no page should hand-write `mx-auto max-w-* px-6` again.

## Forms

`Input`, `Textarea`, `Label` and `FormField` live in `src/components/ui/`.
`FormField` is the one to reach for in practice — it composes a label, the
control (`multiline` switches between `Input` and `Textarea`), and one
hint-or-error message, wiring `aria-describedby` and `aria-invalid`
server-side with no client JS. `Input`/`Textarea` are exported separately
in case a future form needs a control without the full field wrapper.

No Contact page exists yet — these are primitives only, built ahead of
that page per the design-system phase's scope.

## Animation philosophy

Transitions are limited to color/background/border changes on hover and
focus, at whatever duration the relevant Tailwind utility already defaults
to (no custom duration tokens — that would be tokenizing something that
doesn't need it). No transform/scale/opacity entrance animations, no
scroll-triggered effects, no parallax. `prefers-reduced-motion: reduce` is
respected globally in `global.css` and needs no per-component opt-in.

## The MDX component vocabulary (important — read before writing content)

Architecture §8 flagged MDX's biggest risk: if every case study can invent
its own layout, the site becomes unmaintainable within a year. Phase 0
enforces the fix structurally: `src/components/mdx/` contains **only six
components**, and long-form content should not need more than these:

| Component | Use for |
|---|---|
| `MetricCard` | A single before/after stat |
| `Callout` | A note or warning aside |
| `ScreenshotFrame` | Every screenshot — consistent framing across 50+ images |
| `Timeline` | A `<ol>` of dated milestones |
| `BeforeAfter` | Side-by-side before/after comparison |
| `VideoEmbed` | An embedded video (YouTube/Vimeo iframe) |
| `ContinueExploring` | The one and only related-content module (see below) |

If a future case study seems to need a seventh kind of component, treat
that as a signal to reconsider the content rather than reaching straight
for a new component — the vocabulary is deliberately small.

## Content Authoring Guide (case studies)

For voice, tone, reading level, sentence rhythm, technical language, and
when to use diagrams/screenshots/tables/pull quotes, see
`docs/case-study-editorial-style-guide.md` — that document is the
permanent editorial standard; this section covers structure and
mechanics only.

`CaseStudyLayout` renders **Executive Summary** and **Results** directly
from frontmatter, in that fixed order, regardless of how the MDX body is
written — this removes the possibility of "business impact after
technical detail" drift by construction (architecture §7/§13), rather than
relying on a writing guideline alone.

The MDX body itself (the narrative sections between Results and Tools
Used) should use this heading order by convention — the consulting-style
flow required by the confidentiality/writing-style policy below:

```
## Business Problem
## Diagnosis
## Technical Investigation
## Decision Process
## Implementation
## Measured Outcome
## Lessons Learned
```

"Measured Outcome" is prose context/interpretation for the numbers
already shown in the frontmatter-rendered Results section above the
body — it should add color (why the number matters, what it unlocked),
not just repeat the figures.

This isn't parsed/enforced by code — there is one author, so a documented
convention is the appropriate amount of engineering here. If a second
author ever joins, revisit whether this needs enforcing in code.

### Required vs. optional

A case study must have, at minimum: `title`, `executiveSummary` (≤400
chars), `industry`, `role`, `duration`, `publishDate`, and **at least one
real, resume-traceable metric** — `metrics` is schema-enforced to
`min(1)`, not an empty-array default. A "case study" with zero quantified
results is an anecdote; the schema now makes that unpublishable rather
than relying on editorial discipline. The MDX body must cover Business
Problem, Diagnosis, Technical Investigation and Implementation —
Decision Process, Measured Outcome and Lessons Learned are recommended
but can fold into a neighboring section if there isn't a distinct point
to make there.

Screenshots, Before/After, Timeline, pull quotes and Video are all
optional — use them where the specific engagement calls for them, not as
a checklist every case study must complete. A tight, high-signal case
study beats a long one that pads out every optional slot.

### Screenshot strategy

- Every screenshot goes through `ScreenshotFrame` (consistent browser-chrome
  framing) with a required, real `alt` — no decorative filler text.
- 3-5 screenshots per case study is the target range; more than that
  usually means the narrative needs editing, not more evidence.
- `redacted` defaults to `true` on every screenshot (schema-enforced) —
  ScreenshotFrame shows a small "Redacted" label. Blur or crop domain
  names, property/account names, navigation, company branding and any
  user information before the image ever becomes a file in this repo;
  set `redacted: false` only for a screenshot that's genuinely generic
  (e.g. an unbranded, unlabeled chart with no identifying axis/legend
  text).
- **The written analysis must stand on its own without the screenshot.**
  A case study should be fully credible with zero screenshots if the
  metrics and narrative are specific enough — never let a screenshot
  carry information the prose doesn't also state.

### Before/After

`BeforeAfter` takes slotted content, not just images — use it for a
literal image comparison when screenshots are permitted, or for a plain
text before/after description (e.g. "Before: 40% of category pages
returned 404 after the platform migration" / "After: 0 broken category
URLs, full redirect coverage") when they aren't. Use it once per case
study, for the single clearest before/after moment — not for every metric
(that's what the Results section and `MetricCard` are for).

### Timeline

Use `Timeline` for engagements with a real multi-week/month arc worth
walking through (a penalty recovery, a migration) — not for every case
study. Keep entries to 4-6 milestones, dated relative to engagement start
("Week 2", "Month 3") rather than absolute calendar dates unless the
dates are already public, so timing doesn't become an inadvertent
confidentiality leak.

### Metrics

The Results section (rendered from frontmatter `metrics`) should carry
the 2-4 headline numbers a recruiter would repeat to someone else.
Secondary/supporting metrics can appear inline in the Implementation
section via additional `MetricCard` usage — don't stuff every metric into
Results just because the slot exists.

### Pull quotes

Not a seventh MDX component — a native MDX blockquote, styled by
`.content-body blockquote` in `global.css`. Convention: the quote as the
first line, then an attribution line starting with an em dash as the last
line of the same blockquote — the last paragraph is automatically styled
smaller/muted as the attribution:

```
> Rankings held through the entire migration — we didn't lose a single
> day of organic traffic.
> — Client stakeholder, eCommerce client
```

Use a pull quote for a stakeholder's own words captured during the
engagement (distinct from a full `Testimonials` collection entry, which
is a standalone endorsement). Per the confidentiality policy, attribute
by role only, never by employee name, on any `confidential: true` entry
— e.g. "— VP of Marketing, national moving company", not a real name.

### Technical implementation notes

Nest these under `## Implementation` as an `### Technical Investigation`
or `### Technical Implementation Notes` subsection (not a new component)
— fenced code blocks for genuinely generic config/schema patterns
(already styled by `.content-body pre`/`code`), and the existing
`Callout` (`variant="note"`) for a technical aside that needs to stand
out from surrounding prose. Never paste a real redirect rule, schema
block or config snippet verbatim if it contains an actual domain,
internal URL, or campaign/property name — generalize it (`example.com`,
a placeholder path) so the technical substance is verifiable without
the source being identifiable. This keeps a Head-of-SEO-level technical
audience able to verify the work without turning the case study into a
confidentiality risk.

### Confidentiality policy (standing rule — applies to every case study)

**Default assumption: every engagement is confidential unless explicitly
told otherwise.** `confidential` defaults to `true` in the schema; set it
to `false` only for a specific entry with confirmed, explicit permission
to name the client.

Never expose, in text or in a screenshot: client/company name, company
logo, domain name, analytics account IDs, Search Console properties, GA4
property IDs, employee names, internal URLs, campaign names, or search
queries specific enough to identify the client. `CaseStudyLayout` renders
a "Client identity withheld for confidentiality" badge automatically when
`confidential: true`.

Describe the client with a truthful, factual business descriptor instead
of a name — never invent an industry that isn't real. Examples: national
moving company, enterprise SaaS platform, multi-location healthcare
provider, international eCommerce retailer, B2B technology company,
professional services firm, manufacturing business, legal services
company, financial services organisation.

The metric is the proof; the client identity is not. A case study must
be equally compelling with every identifying detail removed — if a draft
only works because the reader recognizes the client, the writing needs
more analytical depth, not less redaction.

### SEO

- Title pattern (supersedes an earlier metric-led recommendation): lead
  with the **problem/discipline**, not a bare metric and never the
  client — e.g. "Recovering Organic Visibility After a Major Google
  Algorithm Impact," not "82% Organic Traffic Recovery" and not any
  client- or domain-referencing title. See
  `docs/case-study-editorial-style-guide.md` for the full titling
  convention and the three approved flagship titles. The metric belongs
  in the Executive Summary and Results, not the headline.
- `executiveSummary` doubles as the meta description (`CaseStudyLayout`
  passes it straight to `BaseLayout`'s `description` prop) — write it as a
  standalone, quotable summary, not a teaser that only makes sense after
  reading the rest.
- Schema: modeled as `Article` with `additionalType: "Report"` (see
  `buildArticleSchema` — schema.org has no native `CaseStudy` type).
- Case studies are included in `llms.txt` and the sitemap automatically —
  nothing to do per-entry.

### Internal linking

`relatedCaseStudies` / `relatedInsights` frontmatter (arrays of slugs) are
the manual, curated links — author these once related content exists.
Where they're empty, `[slug].astro` falls back automatically to
`rankByTagOverlap` (tag-overlap ranking) so every case study still gets
cross-links before manual curation catches up. Every case study links
back to `/case-studies` via its breadcrumb and forward via the one
`ContinueExploring` module — no second related-content pattern.

## "Continue Exploring" — the one relate-content pattern

Architecture §11 replaced "Related Posts" / "Related Content" everywhere
with a single label and a single component: `ContinueExploring`. Do not
introduce a second related-content component or label anywhere in the
site — every future page (Resources, Now, etc.) that needs cross-links
should reuse this one. `src/lib/related-content.ts` provides a simple
tag-overlap ranking function to compute candidates automatically; manual
`relatedInsights`/`relatedCaseStudies` frontmatter overrides take priority
where authored.

## SEO / GEO infrastructure

- **`SEOHead.astro`** — every page's only source of `<title>`, meta
  description, canonical URL, OpenGraph, and Twitter Card tags. Never edit
  `<head>` ad hoc in a page.
- **`JsonLd.astro`** + `src/data/schema/*.ts` — all JSON-LD is built in
  `data/schema/`, never inline in a component. `person.ts` is the canonical
  entity representation referenced everywhere (GEO/Entity SEO — consistent
  entity signals matter more than keyword diversity).
- **`Breadcrumbs.astro`** — renders the visible trail and its
  `BreadcrumbList` JSON-LD from the exact same array, so they cannot drift.
- **Sitemap** — `@astrojs/sitemap` integration, fully automatic.
- **`robots.txt`** — static file in `public/`, points at the sitemap.
- **`llms.txt`** — `src/pages/llms.txt.ts`, rebuilt at build time from live
  `case-studies`/`insights` collections, so it never needs manual upkeep.
- **RSS** — `src/pages/rss.xml.ts`, feeds from the `insights` collection.
- **Dark mode** — class-based (`.dark` on `<html>`), applied by a
  render-blocking inline script in `BaseLayout` to prevent a flash of the
  wrong theme; toggled by `ThemeToggle.astro` with no framework runtime.

All four (sitemap, robots, llms.txt, RSS) will start reflecting real
content the moment Phase 2 content is authored — none of this
infrastructure needs to be touched again.

## Deployment

GitHub Actions (`.github/workflows/deploy.yml`) builds on every push to
`main` and deploys `dist/` to Hostinger over FTPS
(`SamKirkland/FTP-Deploy-Action`). Required repo secrets:

- `HOSTINGER_FTP_SERVER`
- `HOSTINGER_FTP_USERNAME`
- `HOSTINGER_FTP_PASSWORD`
- `HOSTINGER_REMOTE_DIR` (e.g. `/public_html/`)

**Open item:** this assumes Hostinger shared hosting (static file serving
only), which matches Astro's static output. If the Hostinger plan is
Node-capable (VPS/Cloud) and Git-based deployment is preferred instead,
replace this workflow accordingly — flagged in architecture §19/§13 and
not yet confirmed.

## Git branch strategy

- `main` — always production, auto-deploys.
- `dev` — integration branch.
- `feature/*` — one branch per unit of engineering work.
- `content/*` — content-only additions (new case study, new insight),
  kept separate from code changes for easier review.

## Contributing

This repo currently has one contributor, but is set up so a second
engineer could clone it and be productive immediately.

**First-time setup:**

```bash
git clone <repo-url>
cd executive-website
npm install
npm run dev
```

That's it — no `.env` file, no secrets, no external services required to
run the site locally. (Secrets only come into play in CI, for the
Hostinger deploy — see "Deployment" above.)

**Before opening a PR:**

```bash
npm run build   # runs `astro check` then `astro build` — must be clean
```

`npm run build` is the same command CI effectively exercises; if it's
clean locally, the PR should be too.

**Commit style:** this repo's history is organized as one logical unit of
work per commit (e.g. "Build MDX component vocabulary", not "wip" /
"fixes" / "more changes"), with a body explaining *why* a decision was
made where it isn't obvious from the diff. Keep following that pattern —
it's what makes `git log` and `git blame` useful two years from now.

**Branching:** cut a `feature/*` branch for engineering work or `content/*`
for a new case study/insight, open a PR into `dev`, and let `main` only
ever receive merges that are ready to deploy.

## What's explicitly NOT in Phase 0

Per the phase scope, none of these exist yet — they are Phase 2+:

- Home, About, Interactive Resume, Case Studies, Insights, Testimonials,
  Certifications, Contact pages
- Any actual content entries (all four collections are empty)
- Resources and Now pages (Phase 5, per architecture §9/§10)
- Search (Pagefind — not yet decided for v1)
- OG image generation (currently points at a non-existent
  `/og-default.png` — add a real default image before Phase 2 ships)

## Open decisions carried forward (from the frozen architecture)

These block Phase 2 content work and should be resolved before then:

1. Final production domain (`SITE_URL` in `astro.config.mjs` and
   `SITE.url` in `src/data/site.ts` are both placeholders — must match).
2. Case study confidentiality/anonymization policy.
3. Career metrics for the homepage (§6 of the architecture doc).
4. Brand accent color and final font choice.
5. Contact form backend (static hosting has no native handler).
6. Hostinger plan capability (confirms the deployment method above).
7. Resume format finalization (HTML canonical, PDF as generated export —
   decided architecturally, not yet implemented since Resume isn't built).

## Next session: Phase 2 scope

Phase 1 (this session) covered Foundation + Core Shell together. The next
implementation session should build, in order: Home, About, Interactive
Resume, 2–3 case studies, 2–3 Insights — using this scaffold's layouts and
MDX component vocabulary as-is. Bring your CV, screenshots, metrics, and
decisions on the open items above; nothing in this scaffold needs to
change to start that work.
