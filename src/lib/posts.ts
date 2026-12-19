import { getCollection, type CollectionEntry } from "astro:content";
import type { PostTag } from "../data/tags";
import type { Locale } from "../i18n/locale";
import { sectionRoots } from "../i18n/section-roots";
import {
  localizeEntry,
  pairWithTranslations,
  translateAlt,
  type LocalizedEntry,
} from "./translations";

const WORDS_PER_MINUTE = 200;
const CODE_FENCE = /^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1[ \t]*$/gm;

type Original = CollectionEntry<"posts">;
type Translation = CollectionEntry<"postTranslations">;

export type Post = LocalizedEntry<Original, Translation>;

export async function getPublishedPosts(locale: Locale): Promise<Post[]> {
  const pairs = pairWithTranslations(
    "Post",
    await getCollection("posts"),
    await getCollection("postTranslations"),
  );
  return pairs
    .map((pair) =>
      localizeEntry(pair, locale, sectionRoots[locale].blog, translatePostData),
    )
    .sort(
      (a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime(),
    );
}

function translatePostData(
  original: Original,
  translation: Translation,
): Original["data"] {
  const { title, description, cover } = translation.data;
  return {
    ...original.data,
    title,
    description,
    cover:
      original.data.cover &&
      translateAlt("Post", original.id, original.data.cover, cover),
  };
}

export function readingTimeMinutes(post: Post): number {
  const prose = (post.content.body ?? "").replace(CODE_FENCE, "");
  const words = prose.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

export function formatIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function postTagsOf({ data }: Post): PostTag[] {
  return data.tags;
}
