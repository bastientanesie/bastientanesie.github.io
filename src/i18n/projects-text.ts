import type { Locale } from "./locale";

const en = {
  list: {
    title: "Projects",
    description:
      "Web projects by Bastien Tanésie: real-time apps, collaborative platforms and legacy platform maintenance.",
    browseByTag: "Browse by tag",
  },
  ogEyebrow: "Project",
};

export type ProjectsText = typeof en;

const fr: ProjectsText = {
  list: {
    title: "Projets",
    description:
      "Projets web de Bastien Tanésie\u00a0: applications temps réel, plateformes collaboratives et maintenance de plateformes legacy.",
    browseByTag: "Parcourir par tag",
  },
  ogEyebrow: "Projet",
};

export const projectsText: Record<Locale, ProjectsText> = { en, fr };
