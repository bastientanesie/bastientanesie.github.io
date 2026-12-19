import { resolveLocale, type Locale, type LocaleContext } from "./locale";

const en = {
  skipToContent: "Skip to content",
  workInProgress: {
    label: "Work in progress:",
    message: "the content is here, the design is still on its way.",
  },
  navigation: {
    main: "Main",
    mobile: "Mobile",
    menu: "Menu",
    home: "Home",
    about: "About",
    howIWork: "How I work",
    projects: "Projects",
    blog: "Blog",
  },
  footer: {
    profiles: "Profiles",
    credits: "Credits",
    legalNotice: "Legal notice",
    codeLicense: "Code: MIT",
    contentLicense: "Content: CC BY-NC 4.0",
  },
  language: "Language",
  languageBanner: {
    message: "This page is also available in English.",
    link: "Read in English",
    close: "Close",
  },
  theme: {
    legend: "Theme",
    light: "Light",
    dark: "Dark",
    system: "System",
  },
  tags: {
    all: "Tags",
    tech: "Tech tags",
    skill: "Skill tags",
    filter: "Filter tags",
  },
  post: {
    readingTime: (minutes: number) => `${String(minutes)} min read`,
    aiAssisted: "AI-assisted",
    tableOfContents: "On this page",
    headingAnchor: "Link to this section",
  },
  project: {
    ongoing: "present",
  },
};

export type InterfaceText = typeof en;

const fr: InterfaceText = {
  skipToContent: "Aller au contenu",
  workInProgress: {
    label: "Site en construction\u00a0:",
    message: "le contenu est là, le design est encore à venir.",
  },
  navigation: {
    main: "Principale",
    mobile: "Mobile",
    menu: "Menu",
    home: "Accueil",
    about: "À propos",
    howIWork: "Ma façon de travailler",
    projects: "Projets",
    blog: "Blog",
  },
  footer: {
    profiles: "Profils",
    credits: "Crédits",
    legalNotice: "Mentions légales",
    codeLicense: "Code\u00a0: MIT",
    contentLicense: "Contenu\u00a0: CC BY-NC 4.0",
  },
  language: "Langue",
  languageBanner: {
    message: "Cette page existe aussi en français.",
    link: "Lire en français",
    close: "Fermer",
  },
  theme: {
    legend: "Thème",
    light: "Clair",
    dark: "Sombre",
    system: "Système",
  },
  tags: {
    all: "Tags",
    tech: "Tags techniques",
    skill: "Tags de compétences",
    filter: "Filtrer les tags",
  },
  post: {
    readingTime: (minutes) => `${String(minutes)} min de lecture`,
    aiAssisted: "Assisté par IA",
    tableOfContents: "Sur cette page",
    headingAnchor: "Lien vers cette section",
  },
  project: {
    ongoing: "aujourd’hui",
  },
};

export const interfaceText: Record<Locale, InterfaceText> = { en, fr };

export function interfaceTextFor(context: LocaleContext): InterfaceText {
  return interfaceText[resolveLocale(context)];
}
