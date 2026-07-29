/**
 * Site-wide constants. This is the ONLY place personal/brand facts
 * (name, title, social links) should be hard-coded — every component,
 * schema builder, and SEO default reads from here so the entity
 * representation stays identical everywhere (architecture §9 GEO
 * requirement: consistent entity signals across every page).
 *
 * Sourced from Pritish_Banerjee_Resume_2026 (the canonical content
 * source for this phase onward). Facts not present on the resume are
 * left unset with a TODO rather than invented — see inline notes.
 */
export const SITE = {
  name: "Pritish Banerjee",
  jobTitleShort: "Head of SEO",
  positioningStatement:
    "SEO leader with 17 years in organic search, directing technical SEO and entity-led AI search optimization for international clients.",
  // ASSUMPTION, not confirmed by the resume: inferred from this
  // repository's folder name (C:\Projects\pritishbanerjee.com). Update
  // if the real production domain differs.
  url: "https://www.pritishbanerjee.com", // must match astro.config.mjs `site`
  locale: "en",
  titleTemplate: "%s — Pritish Banerjee",
  defaultDescription:
    "Pritish Banerjee — Head of SEO and Organic Growth Leader. Technical SEO, Generative Engine Optimization (GEO) and entity-led AI search strategy for international teams.",
  social: {
    linkedin: "https://www.linkedin.com/in/pritish-banerjee",
    // TODO: not listed on the resume. Add if/when a professional
    // GitHub or X/Twitter presence should be public — do not fabricate
    // a handle. Footer only renders links that are actually set.
    github: "",
    twitter: "",
  },
  contactEmail: "pritish@pritishbanerjee.com",
} as const;
