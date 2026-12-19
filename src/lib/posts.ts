import { getCollection, type CollectionEntry } from "astro:content";
import type { PostTag } from "../data/tags";
import type { Locale } from "../i18n/locale";
import { pairWithTranslations, translateAlt } from "./translations";

const WORDS_PER_MINUTE = 200;
const CODE_FENCE = /^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1[ \t]*$/gm;

type Original = CollectionEntry<"posts">;
type Translation = CollectionEntry<"postTranslations">;

export interface Post {
  id: string;
  slug: string;
  path: string;
  locale: Locale;
  data: Original["data"];
  content: Original | Translation;
}

export async function getPublishedPosts(locale: Locale): Promise<Post[]> {
  const pairs = pairWithTranslations(
    "Post",
    await getCollection("posts"),
    await getCollection("postTranslations"),
  );
  return pairs
    .map(({ original, translation }) =>
      locale === "en"
        ? englishPost(original)
        : frenchPost(original, translation),
    )
    .sort(
      (a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime(),
    );
}

function englishPost(original: Original): Post {
  return {
    id: original.id,
    slug: original.id,
    path: `/blog/${original.id}/`,
    locale: "en",
    data: original.data,
    content: original,
  };
}

function frenchPost(original: Original, translation: Translation): Post {
  const { title, description, slug, cover } = translation.data;
  return {
    id: original.id,
    slug,
    path: `/fr/blog/${slug}/`,
    locale: "fr",
    data: {
      ...original.data,
      title,
      description,
      cover:
        original.data.cover &&
        translateAlt("Post", original.id, original.data.cover, cover),
    },
    content: translation,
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
