import { resolveLocale, type Locale, type LocaleContext } from "./locale";

const en = {
  skipToContent: "Skip to content",
  contact: "Get in touch on LinkedIn",
  navigation: {
    main: "Main",
    menu: "Menu",
    closeMenu: "Close",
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
    label: "Theme:",
    light: "Light",
    dark: "Dark",
    system: "System",
  },
  tags: {
    all: "Tags",
    tech: "Technologies",
    skill: "Skills",
    filter: "Filter tags",
  },
  post: {
    readingTime: (minutes: number) => `${String(minutes)} min read`,
    published: "Published",
    readingTimeLabel: "Reading time",
    writing: "Writing",
    aiAssisted: "AI-assisted",
    headingAnchor: "Link to this section",
  },
  tableOfContents: {
    label: "On this page",
    read: "Read:",
  },
  project: {
    role: "Role",
    client: "Client",
    employer: "Employer",
    period: "Period",
    ongoing: "present",
  },
};

export type InterfaceText = typeof en;

const fr: InterfaceText = {
  skipToContent: "Aller au contenu",
  contact: "Me contacter sur LinkedIn",
  navigation: {
    main: "Principale",
    menu: "Menu",
    closeMenu: "Fermer",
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
    label: "Thème\u00a0:",
    light: "Clair",
    dark: "Sombre",
    system: "Système",
  },
  tags: {
    all: "Tags",
    tech: "Technologies",
    skill: "Compétences",
    filter: "Filtrer les tags",
  },
  post: {
    readingTime: (minutes) => `${String(minutes)} min de lecture`,
    published: "Publié le",
    readingTimeLabel: "Temps de lecture",
    writing: "Rédaction",
    aiAssisted: "Assisté par IA",
    headingAnchor: "Lien vers cette section",
  },
  tableOfContents: {
    label: "Sur cette page",
    read: "Lu\u00a0:",
  },
  project: {
    role: "Rôle",
    client: "Client",
    employer: "Employeur",
    period: "Période",
    ongoing: "aujourd’hui",
  },
};

export const interfaceText: Record<Locale, InterfaceText> = { en, fr };

export function interfaceTextFor(context: LocaleContext): InterfaceText {
  return interfaceText[resolveLocale(context)];
}
