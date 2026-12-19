import { profiles, SITE_NAME } from "../data/site";
import { postTagLabels, projectTagLabels } from "../data/tags";
import { defaultLocale, locales, type Locale } from "../i18n/locale";
import type { PagePair } from "../i18n/page-pairs";
import type { Post } from "./posts";
import { projectTagsOf, type Project } from "./projects";

export { SITE_NAME } from "../data/site";

export const SITEMAP_PATH = "/sitemap-index.xml";

export function textResponse(body: string): Response {
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

export type JsonLdNode = Record<string, unknown>;

export type PageType = "WebPage" | "CollectionPage" | "ProfilePage";

export interface SeoProps {
  title: string;
  description: string;
  noindex?: boolean;
  pageType?: PageType | undefined;
  nodes?: JsonLdNode[] | undefined;
  image?: string | undefined;
  ogType?: "website" | "article";
}

interface GraphOptions {
  locale: Locale;
  site: URL;
  url: URL;
  title: string;
  description: string;
  pageType?: PageType | undefined;
  nodes?: JsonLdNode[] | undefined;
}

export function documentTitle(title: string): string {
  return title.startsWith(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
}

export function absoluteUrl(path: string, site: URL): string {
  return new URL(path, site).href;
}

export function buildJsonLdGraph({
  locale,
  site,
  url,
  title,
  description,
  pageType = "WebPage",
  nodes = [],
}: GraphOptions): JsonLdNode {
  const personId = absoluteUrl("/#person", site);
  const websiteId = absoluteUrl("/#website", site);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: SITE_NAME,
        url: site.href,
        jobTitle: "Laravel & Vue.js Lead Developer",
        knowsAbout: ["Laravel", "Vue.js", "PHP", "Tailwind CSS"],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Rouen",
          addressCountry: "FR",
        },
        sameAs: profiles.map(({ href }) => href),
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: site.href,
        name: SITE_NAME,
        inLanguage: locale,
        publisher: { "@id": personId },
      },
      {
        "@type": pageType,
        "@id": `${url.href}#webpage`,
        url: url.href,
        name: title,
        description,
        inLanguage: locale,
        isPartOf: { "@id": websiteId },
        ...(pageType === "ProfilePage" && { mainEntity: { "@id": personId } }),
      },
      ...nodes,
    ],
  };
}

export const ogLocales: Record<Locale, string> = { en: "en_US", fr: "fr_FR" };

export function alternateVersions(pair: PagePair, site: URL) {
  return [
    ...locales.map((locale) => ({ hreflang: locale, path: pair[locale] })),
    { hreflang: "x-default", path: pair[defaultLocale] },
  ].map(({ hreflang, path }) => ({ hreflang, href: absoluteUrl(path, site) }));
}

export function serializeJsonLd(graph: JsonLdNode): string {
  return JSON.stringify(graph).replaceAll("<", "\\u003c");
}

export function resolveSite({
  site,
  url,
}: {
  site?: URL | undefined;
  url: URL;
}): URL {
  return site ?? new URL(url.origin);
}

export function buildPostNode(post: Post, site: URL): JsonLdNode {
  const { title, description, tags, publishedAt, updatedAt } = post.data;
  const url = absoluteUrl(post.path, site);
  const personId = absoluteUrl("/#person", site);
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    headline: title,
    description,
    datePublished: publishedAt.toISOString(),
    dateModified: (updatedAt ?? publishedAt).toISOString(),
    keywords: tags.map((tag) => postTagLabels[post.locale][tag]),
    inLanguage: post.locale,
    author: { "@id": personId },
    publisher: { "@id": personId },
  };
}

export function buildProjectNode(project: Project, site: URL): JsonLdNode {
  const { title, description, startedAt } = project.data;
  const url = absoluteUrl(project.path, site);
  return {
    "@type": "CreativeWork",
    "@id": `${url}#project`,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    name: title,
    description,
    dateCreated: startedAt,
    keywords: projectTagsOf(project).map(
      (tag) => projectTagLabels[project.locale][tag],
    ),
    inLanguage: project.locale,
    creator: { "@id": absoluteUrl("/#person", site) },
  };
}
