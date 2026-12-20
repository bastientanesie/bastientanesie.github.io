import { describe, expect, it } from "vitest";
import { listedTagsOf } from "./listed-tags";

describe("listedTagsOf", () => {
  it("returns the hand-picked tags in their order", () => {
    expect(
      listedTagsOf({
        techTags: ["php", "mysql"],
        listedTags: ["architecture", "php"],
      }),
    ).toEqual(["architecture", "php"]);
  });

  it("falls back to the first five Tech tags", () => {
    expect(
      listedTagsOf({
        techTags: ["php", "mysql", "vue-js", "docker", "webpack", "renovate"],
      }),
    ).toEqual(["php", "mysql", "vue-js", "docker", "webpack"]);
  });
});
