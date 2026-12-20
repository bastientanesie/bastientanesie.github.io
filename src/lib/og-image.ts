import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import sharp from "sharp";
import satori from "satori";
import type { Locale } from "../i18n/locale.ts";
import { sectionRoots } from "../i18n/section-roots.ts";

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

const FONT_NAME = "Atkinson Hyperlegible Next";
const FONT_DIRECTORY = resolve(
  "node_modules/@fontsource/atkinson-hyperlegible-next/files",
);

const TEXT_COLOR = "#f4f4ea";
const SURFACE_COLOR = "#303617";
const MUTED = "#cacead";

interface OgImageContent {
  title: string;
  eyebrow: string;
  siteName: string;
}

async function loadFonts() {
  const [regular, bold] = await Promise.all([
    readFile(
      resolve(
        FONT_DIRECTORY,
        "atkinson-hyperlegible-next-latin-400-normal.woff",
      ),
    ),
    readFile(
      resolve(
        FONT_DIRECTORY,
        "atkinson-hyperlegible-next-latin-700-normal.woff",
      ),
    ),
  ]);
  return [
    {
      name: FONT_NAME,
      data: regular,
      weight: 400 as const,
      style: "normal" as const,
    },
    {
      name: FONT_NAME,
      data: bold,
      weight: 700 as const,
      style: "normal" as const,
    },
  ];
}

export async function renderOgImage({
  title,
  eyebrow,
  siteName,
}: OgImageContent): Promise<Buffer> {
  const svg = await satori(
    {
      type: "div",
      props: {
        style: {
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          boxSizing: "border-box",
          padding: 80,
          backgroundColor: SURFACE_COLOR,
          color: TEXT_COLOR,
          fontFamily: FONT_NAME,
        },
        children: [
          {
            type: "div",
            props: {
              style: { fontSize: 32, color: MUTED },
              children: eyebrow,
            },
          },
          {
            type: "div",
            props: {
              style: { fontSize: 72, fontWeight: 700, lineHeight: 1.15 },
              children: title,
            },
          },
          {
            type: "div",
            props: {
              style: { fontSize: 32, fontWeight: 700 },
              children: siteName,
            },
          },
        ],
      },
    },
    { width: OG_WIDTH, height: OG_HEIGHT, fonts: await loadFonts() },
  );
  return sharp(Buffer.from(svg)).png().toBuffer();
}

export function ogImagePath(
  kind: "blog" | "projects",
  { locale, slug }: { locale: Locale; slug: string },
): string {
  return `${sectionRoots[locale].og}${kind}/${slug}.png`;
}

export async function ogImageResponse(
  content: OgImageContent,
): Promise<Response> {
  const image = await renderOgImage(content);
  return new Response(new Uint8Array(image), {
    headers: { "Content-Type": "image/png" },
  });
}
