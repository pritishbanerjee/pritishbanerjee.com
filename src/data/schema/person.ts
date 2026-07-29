import { SITE } from "@data/site";

/**
 * Canonical Person schema. Rendered on Home and About via <JsonLd />.
 * Every other entity reference (Article `author`, breadcrumbs `Home`,
 * etc.) should point back to this same shape rather than re-declaring
 * name/title strings — one entity, one representation (GEO/Entity SEO
 * requirement, architecture §9).
 */
export function buildPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.name,
    jobTitle: SITE.jobTitleShort,
    url: SITE.url,
    sameAs: [SITE.social.linkedin, SITE.social.github, SITE.social.twitter].filter(
      Boolean
    ),
  };
}
