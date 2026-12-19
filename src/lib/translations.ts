import type { Locale } from "../i18n/locale";
import type { EntryKind } from "./folder-id";
import { isKebabCase } from "./kebab-case";

const SLUG_OF_TAG_PAGES = "tags";

interface OriginalEntry {
  id: string;
  data: { draft: boolean };
}

interface TranslationEntry {
  id: string;
  data: { slug: string };
}

export interface TranslatedEntry<Original, Translation> {
  original: Original;
  translation: Translation;
}

export interface LocalizedEntry<Original extends OriginalEntry, Translation> {
  id: string;
  slug: string;
  path: string;
  locale: Locale;
  data: Original["data"];
  content: Original | Translation;
}

interface ImageWithAlt<Image> {
  image: Image;
  alt: string;
}

export function pairWithTranslations<
  Original extends OriginalEntry,
  Translation extends TranslationEntry,
>(
  kind: EntryKind,
  originals: Original[],
  translations: Translation[],
): TranslatedEntry<Original, Translation>[] {
  assertValidSlugs(kind, translations);
  const translationsById = new Map(
    translations.map((translation) => [translation.id, translation]),
  );
  return originals
    .filter(({ data }) => !data.draft)
    .map((original) => {
      const translation = translationsById.get(original.id);
      if (!translation) {
        throw new Error(
          `${kind} "${original.id}" is published without Translation: add index.fr.md`,
        );
      }
      return { original, translation };
    });
}

export function localizeEntry<
  Original extends OriginalEntry,
  Translation extends TranslationEntry,
>(
  { original, translation }: TranslatedEntry<Original, Translation>,
  locale: Locale,
  sectionRoot: string,
  translateData: (
    original: Original,
    translation: Translation,
  ) => Original["data"],
): LocalizedEntry<Original, Translation> {
  const isEnglish = locale === "en";
  const slug = isEnglish ? original.id : translation.data.slug;
  return {
    id: original.id,
    slug,
    path: `${sectionRoot}${slug}/`,
    locale,
    data: isEnglish ? original.data : translateData(original, translation),
    content: isEnglish ? original : translation,
  };
}

export function translateAlt<Image>(
  kind: EntryKind,
  id: string,
  original: ImageWithAlt<Image>,
  translated: { alt: string } | undefined,
): ImageWithAlt<Image> {
  if (!translated) {
    throw new Error(
      `${kind} "${id}": the alternative text of its image is missing from index.fr.md`,
    );
  }
  return { image: original.image, alt: translated.alt };
}

function assertValidSlugs(
  kind: EntryKind,
  translations: TranslationEntry[],
): void {
  const idsBySlug = new Map<string, string>();
  for (const { id, data } of translations) {
    const { slug } = data;
    const subject = `${kind} "${id}": slug "${slug}"`;
    if (!isKebabCase(slug)) {
      throw new Error(`${subject} must be kebab-case`);
    }
    if (slug === SLUG_OF_TAG_PAGES) {
      throw new Error(`${subject} is reserved for the tag pages`);
    }
    const otherId = idsBySlug.get(slug);
    if (otherId !== undefined) {
      throw new Error(`${subject} is already used by "${otherId}"`);
    }
    idsBySlug.set(slug, id);
  }
}
