import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getCollection } from "astro:content";
import { SITE } from "@data/site";

// Feeds from the `insights` collection. Empty until Phase 2 content
// is authored — an empty <items> feed is valid RSS, not an error.
export async function GET(context: APIContext) {
  const insights = await getCollection("insights", ({ data }) => !data.draft);

  return rss({
    title: `${SITE.name} — Insights`,
    description: SITE.defaultDescription,
    site: context.site ?? SITE.url,
    items: insights
      .sort((a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf())
      .map((entry) => ({
        title: entry.data.title,
        description: entry.data.description,
        pubDate: entry.data.publishDate,
        link: `/insights/${entry.id}`,
      })),
  });
}
