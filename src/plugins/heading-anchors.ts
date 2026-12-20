import { defineHastPlugin } from "satteri";
import { interfaceText } from "../i18n/interface-text";
import type { Locale } from "../i18n/locale";
import { HEADING_ANCHOR } from "../lib/headings";

function localeOfFile(file: URL | undefined): Locale {
  return file?.pathname.endsWith(".fr.md") ? "fr" : "en";
}

export const headingAnchors = defineHastPlugin({
  name: "heading-anchors",
  element: {
    filter: ["h2", "h3", "h4"],
    visit(node, ctx) {
      const id = node.properties.id;
      if (typeof id !== "string") return;
      ctx.appendChild(node, {
        type: "element",
        tagName: "a",
        properties: {
          href: `#${id}`,
          className: ["heading-anchor"],
          ariaLabel:
            interfaceText[localeOfFile(ctx.fileURL)].post.headingAnchor,
        },
        children: [{ type: "text", value: HEADING_ANCHOR }],
      });
    },
  },
});
