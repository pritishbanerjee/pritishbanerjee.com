export type BreadcrumbItem = {
  name: string;
  url: string;
};

/**
 * Builds BreadcrumbList JSON-LD from the exact same items rendered by
 * <Breadcrumbs />. Always pass the identical array to both the visible
 * component and this builder — a mismatch between visible and schema
 * breadcrumbs is a common technical SEO bug this avoids by construction.
 */
export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
