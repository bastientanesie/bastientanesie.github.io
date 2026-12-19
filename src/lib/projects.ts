import { getCollection, type CollectionEntry } from "astro:content";
import type { ProjectTag } from "../data/tags";
import type { Locale } from "../i18n/locale";
import { pairWithTranslations, translateAlt } from "./translations";

type Original = CollectionEntry<"projects">;
type Translation = CollectionEntry<"projectTranslations">;

export interface Project {
  id: string;
  slug: string;
  path: string;
  locale: Locale;
  data: Original["data"];
  content: Original | Translation;
}

export async function getPublishedProjects(locale: Locale): Promise<Project[]> {
  const pairs = pairWithTranslations(
    "Project",
    await getCollection("projects"),
    await getCollection("projectTranslations"),
  );
  return pairs
    .map(({ original, translation }) =>
      locale === "en"
        ? englishProject(original)
        : frenchProject(original, translation),
    )
    .sort((a, b) => b.data.startedAt.localeCompare(a.data.startedAt));
}

function englishProject(original: Original): Project {
  return {
    id: original.id,
    slug: original.id,
    path: `/projects/${original.id}/`,
    locale: "en",
    data: original.data,
    content: original,
  };
}

function frenchProject(original: Original, translation: Translation): Project {
  const { title, description, slug, role, logo } = translation.data;
  return {
    id: original.id,
    slug,
    path: `/fr/projets/${slug}/`,
    locale: "fr",
    data: {
      ...original.data,
      title,
      description,
      role,
      logo: translateAlt("Project", original.id, original.data.logo, logo),
    },
    content: translation,
  };
}

export function projectTagsOf({ data }: Project): ProjectTag[] {
  return [...data.techTags, ...data.skillTags];
}
