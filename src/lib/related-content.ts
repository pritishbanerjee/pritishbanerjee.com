import type { CollectionEntry } from "astro:content";

/**
 * Computed "Continue Exploring" engine (architecture §11). Ranks
 * candidates by shared tags against a source entry's tags, so every
 * content page gets relevant cross-links even before any manual
 * `relatedInsights` / `relatedCaseStudies` overrides are authored.
 *
 * This is intentionally simple — tag-overlap count, no TF-IDF or
 * embeddings. Revisit only if manual curation + this heuristic prove
 * insufficient once real content volume exists (Phase 4).
 */
export function rankByTagOverlap<
  T extends CollectionEntry<"insights"> | CollectionEntry<"case-studies">
>(source: { tags: string[] }, candidates: T[], limit = 3): T[] {
  return candidates
    .map((candidate) => {
      const candidateTags = new Set(candidate.data.tags ?? []);
      const overlap = source.tags.filter((tag) => candidateTags.has(tag)).length;
      return { candidate, overlap };
    })
    .filter(({ overlap }) => overlap > 0)
    .sort((a, b) => b.overlap - a.overlap)
    .slice(0, limit)
    .map(({ candidate }) => candidate);
}
