import type { APIRoute } from "astro";
import { navigation } from "../data/navigation";
import { interfaceText } from "../i18n/interface-text";
import { localizePath } from "../i18n/page-pairs";
import { getPublishedPosts } from "../lib/posts";
import { getPublishedProjects } from "../lib/projects";
import { rssFeedPaths } from "../lib/rss-feed";
import { SITE_NAME, SITEMAP_PATH, textResponse } from "../lib/seo";

export const GET: APIRoute = async ({ site }) => {
  const link = (label: string, path: string, description?: string) =>
    `- [${label}](${new URL(path, site).href})${description ? `: ${description}` : ""}`;

  const pages = navigation
    .filter(({ href }) => href !== "/")
    .map(({ key, href }) => link(interfaceText.en.navigation[key], href));
  const projects = (await getPublishedProjects("en")).map(({ path, data }) =>
    link(data.title, path, data.description),
  );
  const posts = (await getPublishedPosts("en")).map(({ path, data }) =>
    link(data.title, path, data.description),
  );
  const frenchPages = await Promise.all(
    navigation.map(async ({ key, href }) =>
      link(interfaceText.fr.navigation[key], await localizePath(href, "fr")),
    ),
  );
  const frenchContent = [
    ...(await getPublishedProjects("fr")),
    ...(await getPublishedPosts("fr")),
  ].map(({ path, data }) => link(data.title, path));

  const body = `# ${SITE_NAME}

> Personal site of ${SITE_NAME}: a technical showcase made of a blog and a portfolio of past projects. Published in English and French.

## Pages

${pages.join("\n")}

## Projects

${projects.join("\n")}

## Posts

${posts.join("\n")}

## French version

Same content as above, in French.

${[...frenchPages, ...frenchContent].join("\n")}

## Optional

${link("RSS feed", rssFeedPaths.en)}
${link("RSS feed in French", rssFeedPaths.fr)}
${link("Sitemap", SITEMAP_PATH)}
`;
  return textResponse(body);
};
