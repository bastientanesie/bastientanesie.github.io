import type { Locale } from "./locale";

export type PagePair = Record<Locale, string>;

const fixedPagePairs: PagePair[] = [
  { en: "/how-i-work/", fr: "/fr/ma-facon-de-travailler/" },
  { en: "/legal/", fr: "/fr/mentions-legales/" },
  { en: "/credits/", fr: "/fr/credits/" },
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
