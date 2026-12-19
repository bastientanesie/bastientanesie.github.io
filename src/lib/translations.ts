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

export function translateAlt<Image>(
  kind: EntryKind,
  id: string,
  original: { image: Image; alt: string },
  translated: { alt: string } | undefined,
): { image: Image; alt: string } {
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
