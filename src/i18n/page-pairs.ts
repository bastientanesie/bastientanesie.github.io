import { getPublishedPosts, postTagsOf } from "../lib/posts";
import { getPublishedProjects, projectTagsOf } from "../lib/projects";
import type { Locale } from "./locale";
import { sectionRoots, type Section } from "./section-roots";

export type PagePair = Record<Locale, string>;

export const ENGLISH_HOME_PATH = "/";

function sectionPagePair(section: Section, subpath = ""): PagePair {
  return {
    en: `${sectionRoots.en[section]}${subpath}`,
    fr: `${sectionRoots.fr[section]}${subpath}`,
  };
}

const fixedPagePairs: PagePair[] = [
  { en: ENGLISH_HOME_PATH, fr: "/fr/" },
  sectionPagePair("blog"),
  sectionPagePair("blog", "tags/"),
  sectionPagePair("projects"),
  sectionPagePair("projects", "tags/"),
  { en: "/how-i-work/", fr: "/fr/ma-facon-de-travailler/" },
  { en: "/legal/", fr: "/fr/mentions-legales/" },
  { en: "/credits/", fr: "/fr/credits/" },
];

async function listPostPagePairs(): Promise<PagePair[]> {
  const frenchPosts = await getPublishedPosts("fr");
  const tags = new Set(frenchPosts.flatMap(postTagsOf));
  return [
    ...frenchPosts.map(({ id, path }) => ({
      en: `${sectionRoots.en.blog}${id}/`,
      fr: path,
    })),
    ...[...tags].map((tag) => sectionPagePair("blog", `tags/${tag}/`)),
  ];
}

async function listProjectPagePairs(): Promise<PagePair[]> {
  const frenchProjects = await getPublishedProjects("fr");
  const tags = new Set(frenchProjects.flatMap(projectTagsOf));
  return [
    ...frenchProjects.map(({ id, path }) => ({
      en: `${sectionRoots.en.projects}${id}/`,
      fr: path,
    })),
    ...[...tags].map((tag) => sectionPagePair("projects", `tags/${tag}/`)),
  ];
}

async function listPagePairs(): Promise<PagePair[]> {
  return [
    ...fixedPagePairs,
    ...(await listPostPagePairs()),
    ...(await listProjectPagePairs()),
  ];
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
