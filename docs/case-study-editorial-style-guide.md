# Case Study Editorial Style Guide

This is the permanent editorial standard for every case study on this site. It
exists so that a case study written in this session and one written two years
from now read as if the same person wrote both — because they were.

This site is not a marketing website or an agency portfolio. It is an
executive knowledge base demonstrating technical leadership. Every editorial
decision below optimizes for that: a senior technical reader (a Head of
SEO/Marketing, a CTO, a recruiter who's read a hundred of these) should
finish a case study more confident in the author's judgment, not more sold on
a service.

Benchmark this against senior engineering blogs (Stripe, Cloudflare, Netflix
Tech Blog), enterprise consulting write-ups (McKinsey, BCG case
publications), and technical architecture postmortems — not agency
portfolios, not SaaS marketing case studies.

## Writing voice

First person, practitioner voice — "I diagnosed," "I chose," "I rejected" —
not third-person agency voice ("our team," "the client was thrilled"). The
author is the one making and owning every decision described; the writing
should make that ownership legible without saying so directly.

Write as a peer explaining a real decision to another senior practitioner,
not as a vendor explaining a service to a prospect. The test for every
sentence: would a Head of SEO reading this nod because it's precise, or
would they wince because it sounds like it's trying to sell them something?

## Reading level

Aim for a professional/technical reading level (roughly Flesch-Kincaid grade
10-12) — clear enough that a marketing VP with no SEO background can follow
the argument, precise enough that a technical SEO peer doesn't feel anything
was dumbed down. Simplify sentence structure before simplifying vocabulary —
cut a clause, don't cut a correct technical term.

## Tone

Analytical and understated. State what happened and why it worked; let the
result carry the weight instead of adjectives. No superlatives ("massive,"
"incredible," "game-changing," "cutting-edge"). No enthusiasm performed for
the reader's benefit. Confidence comes from precision and specificity, not
from intensity of language.

Where a decision had a real trade-off or a real failure mode that didn't pan
out, say so. A case study that reads as flawless reads as unverifiable — real
technical work has friction, and naming it is what makes the rest credible.

## Paragraph length

Two to four sentences, one idea per paragraph. If a paragraph does two jobs
(e.g., describes the diagnosis *and* previews the fix), split it. Short
paragraphs aren't a stylistic tic here — they're what makes a technical
document skimmable on a first pass and precise on a close read.

## Sentence rhythm

Default to short-to-medium declarative sentences (roughly 15-25 words).
Vary length deliberately: after two or three sentences of technical detail,
a short sentence (five to ten words) lands as emphasis, not as a fragment.
Avoid stacking more than one subordinate clause into a single sentence —
if a sentence needs three commas to hold its qualifications, it's two
sentences.

## Technical language

Use real, precise terminology — crawl budget, canonicalization, log file
analysis, entity SEO, indexation, structured data — without hedging or
over-explaining. Assume the reader knows the field. The one exception: a
genuinely niche term gets a short parenthetical gloss the first time it
appears in a given case study (e.g., "log file analysis — reviewing server
logs directly to see how Googlebot actually crawled the site, rather than
inferring it from tools").

Never substitute a vague phrase for a precise one. "Optimized the website"
is banned; say what was actually changed (redirect mapping, internal linking
architecture, schema implementation).

## Diagrams

Use only when a structure or process is genuinely easier to understand
visually than in prose — an information-architecture restructuring, a
decision tree for a crawl-budget triage. Not decorative, and not the default.
A diagram is a static image asset run through `ScreenshotFrame` like any
other visual (with the same redaction rules) — this is not a reason to add a
seventh MDX component; the existing vocabulary already covers it.

## Screenshots

Only when a screenshot shows something the prose genuinely can't communicate
as precisely (an actual visual before/after state). Every screenshot is
redacted by default per the confidentiality policy, and every screenshot
must be non-load-bearing — the written analysis has to stand on its own if
the image were deleted. If a case study doesn't need a screenshot to be
convincing, don't add one for visual variety.

## Tables

Use `.data-table` when comparing three or more discrete items across two or
more dimensions — page types before/after a migration, a before/after
comparison across several technical metrics at once. A table is for
scanning and comparing; if the content is meant to be read linearly as an
argument, it belongs in prose, not a table.

## Pull quotes

At most one per case study. Use only when a stakeholder's own words add a
perspective the author's analytical voice structurally can't provide — how
the outcome felt to the business, not a restatement of a metric already in
Results. Per the confidentiality policy, attribute by role only ("— VP of
Marketing, national moving company"), never by name.

## How metrics are introduced

Never state a bare number. Introduce what was being measured and over what
timeframe, then the number, then — where it adds something real — what the
number enabled. 

Bad: "Traffic increased 42%."

Good: "Organic sessions grew 42% over four months, without an increase in
paid spend or content headcount — the gain came entirely from crawl and
indexation remediation."

The second version tells the reader what to attribute the result to, which
is the whole point of a case study over a stat.

## How lessons learned are written

A lesson must be a generalizable principle a different SEO leader could
apply to an unrelated engagement — not a restatement of what happened, and
not a humblebrag disguised as reflection.

Bad: "This project taught me the importance of communication."

Good: "Redirect mapping for a migration of this size needs a rollback plan
before cutover, not after the first ranking drop — by the time a drop is
visible in Search Console, the crawl budget to recover quickly has usually
already been spent elsewhere."

## How uncertainty is communicated

Google doesn't confirm penalty mechanisms or ranking-factor weights, and
real technical SEO work involves inference, not proof. Say so plainly
instead of overclaiming or hedging into vagueness.

Use precise hedging: "The most likely contributing factor was X" / "We
couldn't confirm Y directly, but Z strongly suggested it" / "This is
inference from crawl data, not a confirmed mechanism." Never state an
inferred causal link as settled fact, and never undersell a well-evidenced
conclusion with reflexive false modesty either — calibrate the confidence
language to the actual evidence.

## How confidentiality is referenced

State it once, early, as a settled fact — then never mention it again. One
sentence near the top (the `confidential` badge already signals this
visually; the prose doesn't need to repeat it): e.g. "Client details are
withheld at the client's request; the technical specifics below are
unchanged." Do not interrupt the narrative later with "due to
confidentiality, we can't disclose..." — if a detail can't be disclosed,
simply don't include it, rather than narrating the omission.

## Banned language (with replacements)

| Banned | Why | Instead |
|---|---|---|
| "cutting-edge," "innovative," "game-changing" | Unverifiable superlative | Cut entirely — let the specific decision carry it |
| "we helped the client achieve" | Agency voice, diffuses ownership | "The remediation produced," or state the action directly |
| "passionate about SEO" | Self-promotion, says nothing | Cut |
| "in today's fast-paced digital landscape" | Generic marketing preamble | Cut the opening entirely — start with the actual problem |
| "leverage," "synergy," "holistic approach" | Buzzwords | Say the specific thing being done |
| "our proven methodology" | Sales copy | Describe the actual method, by name |
| "the client was thrilled" | Unverifiable, sentimental | Use a pull quote (if genuine) or a measured outcome instead |

## Titles: problem-centric, not client-centric

Titles name the problem/discipline, never the client, and never lead with a
bare metric (the metric belongs in the Executive Summary and Results, not
the headline — a title that's just a number reads as a marketing stat, not
a technical document title).

Pattern: **[Verb/gerund] + [what was recovered/built/prepared] + [via/after/
for what]** — matching how senior engineering blogs and consulting firms
title a technical write-up.

### Flagship titles (approved direction, working titles below)

1. **Recovering Organic Visibility After a Major Google Algorithm Impact**
   — approved as given; already problem-centric and precise.
2. **Scaling Organic Growth Through Crawl & Indexation Optimisation** —
   approved as given. Stronger alternative if more specificity is wanted
   without identifying the client: *"Scaling eCommerce Organic Growth
   Through Crawl & Indexation Optimisation"* — "eCommerce" is already the
   standing anonymized descriptor for this engagement, so it adds
   specificity without adding risk.
3. **Preparing Businesses for AI Search and Generative Engine
   Optimisation** — workable, but reads slightly generic/generalized
   compared to the other two (it describes a capability rather than a
   specific engagement). Recommended alternative: **"From Rankings to
   Retrieval: Building AI Search Visibility Across a Multi-Sector Client
   Portfolio"** — names the actual paradigm shift (ranked links to
   AI-generated answers) and keeps the same engagement-specific, technical
   framing as the other two titles.
