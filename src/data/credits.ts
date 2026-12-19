import type { Locale } from "../i18n/locale";

type LocalizedText = Record<Locale, string>;

export interface Credit {
  name: string;
  href: string;
  description: LocalizedText;
}

export interface CreditCategory {
  id: string;
  title: LocalizedText;
  credits: readonly Credit[];
}

export const creditCategories: readonly CreditCategory[] = [
  {
    id: "special-thanks",
    title: { en: "Special Thanks", fr: "Remerciements" },
    credits: [
      {
        name: "Thibault Picard",
        href: "https://github.com/Geelik",
        description: {
          en: "For his overall support and friendship",
          fr: "Pour son soutien à tous égards et son amitié",
        },
      },
      {
        name: "Clément Thénard",
        href: "https://clement.thenard.fr",
        description: {
          en: "For his UI/UX consulting and his sense of humour",
          fr: "Pour ses conseils UI/UX et son sens de l’humour",
        },
      },
    ],
  },
  {
    id: "frameworks-and-libraries",
    title: {
      en: "Frameworks and libraries",
      fr: "Frameworks et bibliothèques",
    },
    credits: [
      {
        name: "Astro",
        href: "https://astro.build/",
        description: {
          en: "Static site framework",
          fr: "Framework de sites statiques",
        },
      },
      {
        name: "Tailwind CSS",
        href: "https://tailwindcss.com/",
        description: {
          en: "Utility-first CSS framework",
          fr: "Framework CSS «\u00a0utility-first\u00a0»",
        },
      },
      {
        name: "TypeScript",
        href: "https://www.typescriptlang.org",
        description: { en: "Typed JavaScript", fr: "JavaScript typé" },
      },
      {
        name: "Alpine.js",
        href: "https://alpinejs.dev/",
        description: {
          en: "Lightweight reactive behaviour",
          fr: "Comportements réactifs légers",
        },
      },
      {
        name: "Shiki",
        href: "https://shiki.style/",
        description: { en: "Syntax highlighting", fr: "Coloration syntaxique" },
      },
      {
        name: "Satori",
        href: "https://github.com/vercel/satori",
        description: {
          en: "Open Graph image rendering",
          fr: "Génération des images Open Graph",
        },
      },
      {
        name: "Sharp",
        href: "https://sharp.pixelplumbing.com/",
        description: { en: "Image processing", fr: "Traitement d’images" },
      },
    ],
  },
  {
    id: "fonts-and-images",
    title: { en: "Fonts & Images", fr: "Polices et images" },
    credits: [
      {
        name: "Atkinson Hyperlegible Next",
        href: "https://www.brailleinstitute.org/freefont/",
        description: {
          en: "Typeface of the site, by the Braille Institute",
          fr: "Police de caractères du site, par le Braille Institute",
        },
      },
      {
        name: "Inter",
        href: "https://rsms.me/inter/",
        description: {
          en: "Typeface of the Open Graph images",
          fr: "Police de caractères des images Open Graph",
        },
      },
      {
        name: "Fontsource",
        href: "https://fontsource.org/",
        description: {
          en: "Self-hosted font packages",
          fr: "Paquets de polices auto-hébergées",
        },
      },
      {
        name: "Arnaud Lemercier",
        href: "https://arnaud.lemercier.me/",
        description: { en: "Author of my avatar", fr: "Auteur de mon avatar" },
      },
    ],
  },
  {
    id: "tooling",
    title: { en: "Tooling", fr: "Outils" },
    credits: [
      {
        name: "PhpStorm",
        href: "https://www.jetbrains.com/phpstorm/",
        description: { en: "JetBrains IDE", fr: "IDE de JetBrains" },
      },
      {
        name: "VSCode",
        href: "https://code.visualstudio.com/",
        description: { en: "Code editor", fr: "Éditeur de code" },
      },
      {
        name: "GitKraken",
        href: "https://www.gitkraken.com/",
        description: { en: "Git client", fr: "Client Git" },
      },
      {
        name: "Claude Code",
        href: "https://claude.ai/code",
        description: { en: "AI coding agent", fr: "Agent de programmation IA" },
      },
    ],
  },
  {
    id: "workflow",
    title: { en: "Workflow", fr: "Méthode de travail" },
    credits: [
      {
        name: "Matt Pocock's skills",
        href: "https://github.com/mattpocock/skills",
        description: {
          en: "Agent skills used to specify, implement and review the site",
          fr: "Skills d’agent utilisés pour spécifier, développer et relire le site",
        },
      },
    ],
  },
  {
    id: "services",
    title: { en: "Services", fr: "Services" },
    credits: [
      {
        name: "GitHub Pages",
        href: "https://pages.github.com/",
        description: { en: "Hosting", fr: "Hébergement" },
      },
    ],
  },
];
