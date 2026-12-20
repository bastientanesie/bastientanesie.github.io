import type { Locale } from "./locale";

const en = {
  filterLabel: "Filter by tag",
  list: {
    title: "Blog",
    lead: "Articles on Laravel, PHP, Ansible and DevOps.",
    description:
      "Articles on Laravel, PHP, Ansible and DevOps by Bastien Tanésie.",
    browseByTag: "Browse by tag",
  },
  tagIndex: {
    title: "Post tags",
    description: "Browse Posts by tag.",
  },
  tagPage: {
    title: (label: string) => `Posts tagged ${label}`,
    allTags: "All Post tags",
  },
  feed: {
    title: "Bastien Tanésie — Blog",
    description: "Posts by Bastien Tanésie.",
  },
  ogEyebrow: "Post",
};

export type BlogText = typeof en;

const fr: BlogText = {
  filterLabel: "Filtrer par tag",
  list: {
    title: "Blog",
    lead: "Articles sur Laravel, PHP, Ansible et le DevOps.",
    description:
      "Articles sur Laravel, PHP, Ansible et le DevOps, par Bastien Tanésie.",
    browseByTag: "Parcourir par tag",
  },
  tagIndex: {
    title: "Tags des articles",
    description: "Parcourir les articles par tag.",
  },
  tagPage: {
    title: (label) => `Articles avec le tag ${label}`,
    allTags: "Tous les tags des articles",
  },
  feed: {
    title: "Bastien Tanésie — Blog",
    description: "Les articles de Bastien Tanésie.",
  },
  ogEyebrow: "Article",
};

export const blogText: Record<Locale, BlogText> = { en, fr };
