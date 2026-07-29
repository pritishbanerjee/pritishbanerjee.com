import { SITE } from "./site";

/**
 * Defaults consumed by <SEOHead />. Any page can override any field;
 * nothing here should be duplicated inline in a page — change it once,
 * here, and every page inherits it.
 */
export const SEO_DEFAULTS = {
  titleTemplate: SITE.titleTemplate,
  description: SITE.defaultDescription,
  ogType: "website" as const,
  twitterCard: "summary_large_image" as const,
  locale: SITE.locale,
};
