import { SITE } from "@data/site";

type ArticleSchemaInput = {
  title: string;
  description: string;
  url: string;
  publishDate: Date;
  updatedDate?: Date;
  image?: string;
};

/**
 * Used for Insights entries. Case studies also use this builder with
 * `additionalType` set to distinguish them, since schema.org has no
 * native "CaseStudy" type (architecture §13, risk #2).
 */
export function buildArticleSchema(
  input: ArticleSchemaInput,
  additionalType?: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    ...(additionalType ? { additionalType } : {}),
    headline: input.title,
    description: input.description,
    url: input.url,
    datePublished: input.publishDate.toISOString(),
    dateModified: (input.updatedDate ?? input.publishDate).toISOString(),
    ...(input.image ? { image: input.image } : {}),
    author: {
      "@type": "Person",
      name: SITE.name,
      url: SITE.url,
    },
  };
}
