import type { Locale } from "./locale";

const en = {
  filterLabel: "Filter by technology or skill",
  list: {
    title: "Projects",
    lead: "Professional projects I built, led or maintained.",
    description:
      "Web projects by Bastien Tanésie: real-time apps, collaborative platforms and legacy platform maintenance.",
    browseByTag: "Browse by tag",
  },
  tagIndex: {
    title: "Project tags",
    description: "Browse Projects by tag.",
  },
  tagPage: {
    title: (label: string) => `Projects tagged ${label}`,
    allTags: "All Project tags",
  },
  otherProjects: "Other projects",
  ogEyebrow: "Project",
};

export type ProjectsText = typeof en;

const fr: ProjectsText = {
  filterLabel: "Filtrer par techno ou compétence",
  list: {
    title: "Projets",
    lead: "Des projets professionnels que j’ai construits, pilotés ou maintenus.",
    description:
      "Projets web de Bastien Tanésie\u00a0: applications temps réel, plateformes collaboratives et maintenance de plateformes legacy.",
    browseByTag: "Parcourir par tag",
  },
  tagIndex: {
    title: "Tags des projets",
    description: "Parcourir les projets par tag.",
  },
  tagPage: {
    title: (label) => `Projets avec le tag ${label}`,
    allTags: "Tous les tags des projets",
  },
  otherProjects: "Autres projets",
  ogEyebrow: "Projet",
};

export const projectsText: Record<Locale, ProjectsText> = { en, fr };
