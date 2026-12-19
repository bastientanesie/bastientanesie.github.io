import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { postTags } from "../data/tags";
import { getPublishedPosts } from "../lib/posts";
import { SITE_NAME } from "../lib/seo";

export const GET: APIRoute = async ({ site }) => {
  const posts = await getPublishedPosts("en");
  return rss({
    title: `${SITE_NAME} — Blog`,
    description: `Posts by ${SITE_NAME}.`,
    site: new URL("/", site).href,
    items: posts.map(({ path, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.publishedAt,
      link: path,
      categories: data.tags.map((tag) => postTags[tag]),
    })),
  });
};
