import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/**
 * Content Layer API (current Astro content collections approach —
 * supersedes the legacy src/content/config.ts + `type: "content"`
 * pattern). Each collection uses the glob() loader to read Markdown/
 * MDX files from its own directory.
 */

/**
 * Shared metric shape used across case studies and (optionally) the
 * Interactive Resume. Kept intentionally small — a metric is a single
 * before/after fact, not a chart config.
 */
const metric = z.object({
  label: z.string(),
  before: z.string(),
  after: z.string(),
  timeframe: z.string().optional(),
});

/**
 * Case Studies
 * ------------
 * Frontmatter carries every structured/extractable field (used by
 * CaseStudyLayout to render the Executive Summary, metrics table and
 * Continue Exploring module in a fixed order). The MDX body carries the
 * narrative sections in this required heading order — see README
 * "Content Authoring Guide":
 *   ## Business Challenge
 *   ## Technical Diagnosis
 *   ## Strategy
 *   ## Implementation
 *   ## Lessons Learned
 * CaseStudyLayout does not parse the body to enforce this order; it is
 * an authoring convention documented once, not re-derived per file.
 */
const caseStudies = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/case-studies" }),
  schema: ({ image }) => {
    // Declared inside the factory (rather than at module scope) because
    // it needs the same `image()` helper the collection schema uses —
    // this validates each screenshot against a real file at build time
    // and gives ScreenshotFrame the ImageMetadata it expects, instead of
    // an unvalidated string path.
    const screenshot = z.object({
      image: image(),
      alt: z.string(), // required — accessibility + image SEO, no decorative filler
      caption: z.string().optional(),
      // Default true: per the standing confidentiality policy, every
      // screenshot is assumed to need blurring/cropping (domain,
      // branding, nav, account/property names, user data) before it's
      // usable at all. Set to false only for the rare screenshot that
      // genuinely contains nothing identifying (e.g. a fully generic,
      // unbranded chart). Drives a small "Redacted" label on
      // ScreenshotFrame so the omission reads as deliberate.
      redacted: z.boolean().default(true),
    });

    return z.object({
      title: z.string(),
      executiveSummary: z.string().max(400),
      industry: z.string(),
      role: z.string(),
      duration: z.string(),
      tags: z.array(z.string()).default([]),
      tools: z.array(z.string()).default([]),
      // A case study with zero quantified results isn't a case study —
      // it's an anecdote. Every entry must lead with at least one real,
      // resume-traceable metric (min(1), not .default([])).
      metrics: z.array(metric).min(1),
      screenshots: z.array(screenshot).default([]),
      relatedInsights: z.array(z.string()).default([]),
      relatedCaseStudies: z.array(z.string()).default([]),
      // Default true: standing policy is every engagement is treated as
      // confidential unless explicitly cleared to be named (architecture
      // decision, not a per-entry judgment call). Drives a "Client
      // identity withheld for confidentiality" note in CaseStudyLayout —
      // an explicit, stated reason reads as more credible to a recruiter
      // than silent vagueness. Set to false only for an engagement with
      // confirmed, explicit permission to name the client.
      confidential: z.boolean().default(true),
      ogImage: image().optional(),
      publishDate: z.date(),
      updatedDate: z.date().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    });
  },
});

/**
 * Insights (formerly "Articles")
 * -------------------------------
 * Positioned as executive thought leadership. keyTakeaways is the
 * GEO-facing TL;DR block rendered at the top of every Insight by
 * InsightLayout.
 */
const insights = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/insights" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().max(160),
      category: z.enum([
        "technical-seo",
        "geo-ai-search",
        "content-strategy",
        "local-seo",
        "case-study-methodology",
      ]),
      tags: z.array(z.string()).default([]),
      keyTakeaways: z.array(z.string()).min(1),
      relatedCaseStudies: z.array(z.string()).default([]),
      relatedInsights: z.array(z.string()).default([]),
      ogImage: image().optional(),
      publishDate: z.date(),
      updatedDate: z.date().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

/**
 * Testimonials (formerly "Recommendations")
 * ------------------------------------------
 * `verified` drives visual/priority weighting: verifiable (LinkedIn or
 * similar public URL) testimonials are prioritised on the homepage and
 * Testimonials page over unverifiable text-only quotes.
 */
const testimonials = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/testimonials" }),
  schema: ({ image }) =>
    z.object({
      authorName: z.string(),
      authorTitle: z.string(),
      authorCompany: z.string(),
      relationship: z.string(),
      quote: z.string(),
      date: z.date(),
      linkedinUrl: z.string().url().optional(),
      verified: z.boolean().default(false),
      photo: image().optional(),
      featured: z.boolean().default(false),
    }),
});

/**
 * Certifications
 * --------------
 * Indexable but intentionally absent from primary navigation (see
 * architecture §4). Surfaced from About, the Interactive Resume, and
 * relevant case studies instead.
 */
const certifications = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/certifications" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      issuer: z.string(),
      dateIssued: z.date(),
      expiryDate: z.date().optional(),
      credentialUrl: z.string().url().optional(),
      skills: z.array(z.string()).default([]),
      logo: image().optional(),
    }),
});

export const collections = {
  "case-studies": caseStudies,
  insights,
  testimonials,
  certifications,
};
