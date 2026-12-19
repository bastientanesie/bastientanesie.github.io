import { writeFile } from "node:fs/promises";
import { SITE_NAME } from "../src/data/site.ts";
import type { Locale } from "../src/i18n/locale.ts";
import { renderOgImage } from "../src/lib/og-image.ts";

interface DefaultImage {
  file: string;
  title: string;
  eyebrow: string;
}

const defaultImages: Record<Locale, DefaultImage> = {
  en: {
    file: "src/assets/og-default.png",
    title: "Software engineering, accessible and fast",
    eyebrow: "Personal site",
  },
  fr: {
    file: "src/assets/og-default-fr.png",
    title: "Développement logiciel, accessible et rapide",
    eyebrow: "Site personnel",
  },
};

for (const { file, title, eyebrow } of Object.values(defaultImages)) {
  const image = await renderOgImage({ title, eyebrow, siteName: SITE_NAME });
  await writeFile(file, image);
}
