import type { Locale } from "./locale";

export type PagePair = Record<Locale, string>;

const fixedPagePairs: PagePair[] = [
  { en: "/legal/", fr: "/fr/mentions-legales/" },
];

function listPagePairs(): Promise<PagePair[]> {
  return Promise.resolve(fixedPagePairs);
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
