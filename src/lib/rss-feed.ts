import rss from "@astrojs/rss";
import { postTagLabels } from "../data/tags";
import { blogText } from "../i18n/blog-text";
import type { Locale } from "../i18n/locale";
import { localizePath } from "../i18n/page-pairs";
import { getPublishedPosts } from "./posts";

export const rssFeedPaths: Record<Locale, string> = {
  en: "/rss.xml",
  fr: "/fr/rss.xml",
};

export async function rssFeedResponse(
  locale: Locale,
  site: URL | undefined,
): Promise<Response> {
  const posts = await getPublishedPosts(locale);
  return rss({
    ...blogText[locale].feed,
    site: new URL(await localizePath("/", locale), site).href,
    customData: `<language>${locale}</language>`,
    items: posts.map(({ path, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.publishedAt,
      link: path,
      categories: data.tags.map((tag) => postTagLabels[locale][tag]),
    })),
  });
}
