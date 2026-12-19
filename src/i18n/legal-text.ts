import type { Locale } from "./locale";

const en = {
  title: "Legal notice",
  description: "Legal notice of the personal site of Bastien Tanésie.",
  publisher: {
    title: "Publisher",
    text: "This site is published by Bastien Tanésie, acting as a private individual. It can be reached through the profiles listed in the footer.",
  },
  hosting: {
    title: "Hosting",
    text: "This site is hosted by GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, United States, through GitHub Pages.",
  },
  tracking: {
    title: "Tracking",
    text: "This site does not use cookies, analytics or any third-party tracking. No personal data is collected by the publisher.",
  },
  logs: {
    title: "Server logs",
    text: "As the host, GitHub may collect technical logs such as IP addresses when pages are served. The publisher has no control over these logs; see",
    privacyStatement: "GitHub's privacy statement",
  },
};

export type LegalText = typeof en;

const fr: LegalText = {
  title: "Mentions légales",
  description: "Mentions légales du site personnel de Bastien Tanésie.",
  publisher: {
    title: "Éditeur",
    text: "Ce site est édité par Bastien Tanésie, à titre de particulier. Vous pouvez le contacter via les profils indiqués en pied de page.",
  },
  hosting: {
    title: "Hébergement",
    text: "Ce site est hébergé par GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis, via GitHub Pages.",
  },
  tracking: {
    title: "Suivi",
    text: "Ce site n’utilise ni cookies, ni outils de mesure d’audience, ni aucun traceur tiers. L’éditeur ne collecte aucune donnée personnelle.",
  },
  logs: {
    title: "Journaux du serveur",
    text: "En tant qu’hébergeur, GitHub peut collecter des journaux techniques, comme les adresses IP, lorsque des pages sont servies. L’éditeur n’a aucun contrôle sur ces journaux\u00a0; consultez",
    privacyStatement: "la déclaration de confidentialité de GitHub",
  },
};

export const legalText: Record<Locale, LegalText> = { en, fr };
