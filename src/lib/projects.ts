import { getCollection, type CollectionEntry } from "astro:content";
import type { ProjectTag } from "../data/tags";
import type { Locale } from "../i18n/locale";
import { sectionRoots } from "../i18n/section-roots";
import {
  localizeEntry,
  pairWithTranslations,
  translateAlt,
  type LocalizedEntry,
} from "./translations";

type Original = CollectionEntry<"projects">;
type Translation = CollectionEntry<"projectTranslations">;

export type Project = LocalizedEntry<Original, Translation>;

export async function getPublishedProjects(locale: Locale): Promise<Project[]> {
  const pairs = pairWithTranslations(
    "Project",
    await getCollection("projects"),
    await getCollection("projectTranslations"),
  );
  return pairs
    .map((pair) =>
      localizeEntry(
        pair,
        locale,
        sectionRoots[locale].projects,
        translateProjectData,
      ),
    )
    .sort((a, b) => b.data.startedAt.localeCompare(a.data.startedAt));
}

function translateProjectData(
  original: Original,
  translation: Translation,
): Original["data"] {
  const { title, description, role, logo } = translation.data;
  return {
    ...original.data,
    title,
    description,
    role,
    logo: translateAlt("Project", original.id, original.data.logo, logo),
  };
}

export function projectTagsOf({ data }: Project): ProjectTag[] {
  return [...data.techTags, ...data.skillTags];
}
