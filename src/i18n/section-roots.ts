import type { Locale } from "./locale";

export type Section = "blog" | "projects" | "og";

export const sectionRoots: Record<Locale, Record<Section, string>> = {
  en: { blog: "/blog/", projects: "/projects/", og: "/og/" },
  fr: { blog: "/fr/blog/", projects: "/fr/projets/", og: "/fr/og/" },
};
