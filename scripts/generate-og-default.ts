import { writeFile } from "node:fs/promises";
import { SITE_NAME } from "../src/data/site.ts";
import { renderOgImage } from "../src/lib/og-image.ts";

const defaultImages = [
  {
    file: "src/assets/og-default.png",
    title: "Software engineering, accessible and fast",
    eyebrow: "Personal site",
  },
  {
    file: "src/assets/og-default-fr.png",
    title: "Développement logiciel, accessible et rapide",
    eyebrow: "Site personnel",
  },
];

for (const { file, title, eyebrow } of defaultImages) {
  const image = await renderOgImage({ title, eyebrow, siteName: SITE_NAME });
  await writeFile(file, image);
}
