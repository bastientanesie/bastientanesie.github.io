import type { MarkdownHeading } from "astro";

export const HEADING_ANCHOR = "#";

export function withoutAnchors(headings: MarkdownHeading[]): MarkdownHeading[] {
  return headings.map((heading) => ({
    ...heading,
    text: heading.text.endsWith(HEADING_ANCHOR)
      ? heading.text.slice(0, -HEADING_ANCHOR.length)
      : heading.text,
  }));
}
