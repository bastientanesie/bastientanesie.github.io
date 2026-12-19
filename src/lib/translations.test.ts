import { describe, expect, it } from "vitest";
import { pairWithTranslations, translateAlt } from "./translations";

const original = (id: string, draft = false) => ({ id, data: { draft } });
const translation = (id: string, slug: string) => ({ id, data: { slug } });

describe("pairWithTranslations", () => {
  it("pairs each published entry with the Translation of the same folder", () => {
    const first = original("first");
    const second = original("second");
    const premier = translation("first", "premier");
    const deuxieme = translation("second", "deuxieme");

    expect(
      pairWithTranslations("Post", [first, second], [deuxieme, premier]),
    ).toEqual([
      { original: first, translation: premier },
      { original: second, translation: deuxieme },
    ]);
  });

  it("rejects a published entry without Translation", () => {
    expect(() =>
      pairWithTranslations(
        "Post",
        [original("first"), original("second")],
        [translation("first", "premier")],
      ),
    ).toThrow(
      'Post "second" is published without Translation: add index.fr.md',
    );
  });

  it("exempts drafts from Translation and leaves them out", () => {
    expect(
      pairWithTranslations("Project", [original("draft", true)], []),
    ).toEqual([]);
  });

  it.each(["Premier", "premier_post", "premier post", "évidence", "a--b", ""])(
    'rejects the non kebab-case slug "%s"',
    (slug) => {
      expect(() =>
        pairWithTranslations(
          "Post",
          [original("first")],
          [translation("first", slug)],
        ),
      ).toThrow(`Post "first": slug "${slug}" must be kebab-case`);
    },
  );

  it("rejects a slug used twice in the collection, drafts included", () => {
    expect(() =>
      pairWithTranslations(
        "Project",
        [original("first"), original("second", true)],
        [translation("first", "pareil"), translation("second", "pareil")],
      ),
    ).toThrow('Project "second": slug "pareil" is already used by "first"');
  });

  it("rejects the slug reserved for the tag pages", () => {
    expect(() =>
      pairWithTranslations(
        "Post",
        [original("first")],
        [translation("first", "tags")],
      ),
    ).toThrow('Post "first": slug "tags" is reserved');
  });
});

describe("translateAlt", () => {
  const cover = { image: "cover.png", alt: "A red door" };

  it("keeps the image and replaces its alternative text", () => {
    expect(
      translateAlt("Post", "first", cover, { alt: "Une porte rouge" }),
    ).toEqual({ image: "cover.png", alt: "Une porte rouge" });
  });

  it("rejects an image whose alternative text is not translated", () => {
    expect(() => translateAlt("Post", "first", cover, undefined)).toThrow(
      'Post "first": the alternative text of its image is missing from index.fr.md',
    );
  });
});
