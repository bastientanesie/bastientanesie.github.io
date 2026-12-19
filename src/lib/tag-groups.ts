import {
  postTagLabels,
  projectSkillTags,
  projectTagLabels,
  projectTechTags,
} from "../data/tags";
import { interfaceText } from "../i18n/interface-text";
import type { Locale } from "../i18n/locale";
import { getPublishedPosts, postTagsOf } from "./posts";
import { getPublishedProjects, projectTagsOf } from "./projects";
import { summarizeTags, type TagSummary } from "./tags";

export interface TagGroup {
  name: string;
  kind: "tech" | "skill";
  tags: TagSummary<string>[];
}

export async function projectTagGroups(locale: Locale): Promise<TagGroup[]> {
  const { tech, skill } = interfaceText[locale].tags;
  const summaries = summarizeTags(
    await getPublishedProjects(locale),
    projectTagsOf,
    projectTagLabels[locale],
  );
  return [
    {
      name: tech,
      kind: "tech",
      tags: summaries.filter(({ tag }) => tag in projectTechTags),
    },
    {
      name: skill,
      kind: "skill",
      tags: summaries.filter(({ tag }) => tag in projectSkillTags),
    },
  ];
}

export async function postTagGroups(locale: Locale): Promise<TagGroup[]> {
  const tags = summarizeTags(
    await getPublishedPosts(locale),
    postTagsOf,
    postTagLabels[locale],
  );
  return [{ name: interfaceText[locale].tags.all, kind: "tech", tags }];
}
