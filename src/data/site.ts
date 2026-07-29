/**
 * Site-wide constants. This is the ONLY place personal/brand facts
 * (name, title, social links) should be hard-coded — every component,
 * schema builder, and SEO default reads from here so the entity
 * representation stays identical everywhere (architecture §9 GEO
 * requirement: consistent entity signals across every page).
 *
 * TODO(Phase 2): replace placeholder values once finalised (name,
 * final domain, social URLs, career metrics for the homepage).
 */
export const SITE = {
  name: "Your Name",
  jobTitleShort: "Senior SEO Leader",
  positioningStatement:
    "Technical SEO and organic growth leader for international teams.",
  url: "https://www.example.com", // must match astro.config.mjs `site`
  locale: "en",
  titleTemplate: "%s — Your Name",
  defaultDescription:
    "Executive site of Your Name — Technical SEO, GEO/AI Search and organic growth leadership.",
  social: {
    linkedin: "https://www.linkedin.com/in/your-profile",
    github: "https://github.com/your-handle",
    twitter: "https://x.com/your-handle",
  },
  contactEmail: "you@example.com",
} as const;
