import { getPublishedPosts, postTagsOf } from "../lib/posts";
import type { Locale } from "./locale";

export type PagePair = Record<Locale, string>;

const fixedPagePairs: PagePair[] = [
  { en: "/blog/", fr: "/fr/blog/" },
  { en: "/blog/tags/", fr: "/fr/blog/tags/" },
  { en: "/how-i-work/", fr: "/fr/ma-facon-de-travailler/" },
  { en: "/legal/", fr: "/fr/mentions-legales/" },
  { en: "/credits/", fr: "/fr/credits/" },
];

async function listPostPagePairs(): Promise<PagePair[]> {
  const frenchPosts = await getPublishedPosts("fr");
  const tags = new Set(frenchPosts.flatMap(postTagsOf));
  return [
    ...frenchPosts.map(({ id, path }) => ({ en: `/blog/${id}/`, fr: path })),
    ...[...tags].map((tag) => ({
      en: `/blog/tags/${tag}/`,
      fr: `/fr/blog/tags/${tag}/`,
    })),
  ];
}

async function listPagePairs(): Promise<PagePair[]> {
  return [...fixedPagePairs, ...(await listPostPagePairs())];
}

export async function findPagePair(
  path: string,
): Promise<PagePair | undefined> {
  const pairs = await listPagePairs();
  return pairs.find((pair) => Object.values(pair).includes(path));
}

export async function localizePath(
  path: string,
  locale: Locale,
): Promise<string> {
  return (await findPagePair(path))?.[locale] ?? path;
}
