import { describe, expect, it } from "vitest";
import { withoutAnchors } from "./headings";

const heading = (text: string) => ({ depth: 2, slug: "slug", text });

describe("withoutAnchors", () => {
  it("removes the link sign appended to a heading", () => {
    expect(withoutAnchors([heading("Context#")])).toEqual([heading("Context")]);
  });

  it("removes only that sign", () => {
    expect(withoutAnchors([heading("Why C##")])).toEqual([heading("Why C#")]);
  });

  it("keeps a heading without link", () => {
    expect(withoutAnchors([heading("Context")])).toEqual([heading("Context")]);
  });
});
