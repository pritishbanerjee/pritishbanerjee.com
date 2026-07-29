import type { APIContext } from "astro";
import { getCollection } from "astro:content";
import { SITE } from "@data/site";

/**
 * llms.txt — a curated summary for LLM crawlers (architecture §9).
 * Rebuilt at build time from live content collections, so it always
 * reflects what's actually published rather than needing manual
 * upkeep as case studies/insights are added.
 */
export async function GET(context: APIContext) {
  const [caseStudies, insights] = await Promise.all([
    getCollection("case-studies", ({ data }) => !data.draft),
    getCollection("insights", ({ data }) => !data.draft),
  ]);

  const site = (context.site ?? new URL(SITE.url)).toString().replace(/\/$/, "");

  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.positioningStatement}`,
    "",
    SITE.defaultDescription,
    "",
    "## Key pages",
    `- About: ${site}/about`,
    `- Case Studies: ${site}/case-studies`,
    `- Interactive Resume: ${site}/resume`,
    `- Insights: ${site}/insights`,
    `- Contact: ${site}/contact`,
    "",
  ];

  if (caseStudies.length > 0) {
    lines.push("## Case Studies");
    for (const entry of caseStudies) {
      lines.push(`- ${entry.data.title}: ${site}/case-studies/${entry.id}`);
    }
    lines.push("");
  }

  if (insights.length > 0) {
    lines.push("## Insights");
    for (const entry of insights) {
      lines.push(`- ${entry.data.title}: ${site}/insights/${entry.id}`);
    }
    lines.push("");
  }

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
