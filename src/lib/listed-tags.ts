import type { ProjectTag, ProjectTechTag } from "../data/tags";

export const MAX_LISTED_TAGS = 5;

interface TaggedProject {
  techTags: ProjectTechTag[];
  listedTags?: ProjectTag[] | undefined;
}

export function listedTagsOf({
  techTags,
  listedTags,
}: TaggedProject): ProjectTag[] {
  return listedTags ?? techTags.slice(0, MAX_LISTED_TAGS);
}
