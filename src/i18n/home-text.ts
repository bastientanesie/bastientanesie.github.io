import type { Locale } from "./locale";

const en = {
  title: "Bastien Tanésie — Laravel & Vue.js Lead Developer",
  description:
    "Laravel and Vue.js Lead Developer with 15 years of PHP experience. Open to permanent roles: full remote in Europe or hybrid around Rouen, France.",
  getInTouch: "Get in touch on LinkedIn",
  hero: {
    title: "Laravel & Vue.js Lead Developer",
    text: "I build and lead the development of web products end to end, from Laravel backends to Vue.js interfaces. 15 years of PHP, and open to a permanent role: full remote in Europe, or hybrid around Rouen, France.",
    seeProjects: "See my projects",
    portraitAlt: "Illustrated portrait of Bastien Tanésie",
  },
  keyFigures: {
    title: "Key figures",
    items: [
      { value: "15 years", label: "of PHP, from Zend Framework to Laravel" },
      {
        value: "20+ projects",
        label: "delivered for clients, from startups to public tenders",
      },
      {
        value: "9 projects",
        label: "led end to end, from specification to production",
      },
      { value: "4 hats", label: "backend, frontend, DevOps and team lead" },
    ],
  },
  strengths: {
    title: "What I bring to your team",
    items: [
      {
        title: "Laravel & PHP on the backend",
        text: "Architecture, data modelling and APIs on MySQL-backed applications, from first specification to production. Laravel makes it easy to maintain.",
      },
      {
        title: "Vue.js & Tailwind on the frontend",
        text: "Interfaces built with Vue.js and Tailwind CSS on live platforms. Alpine.js for lighter needs. I care as much about the frontend as I do about the backend.",
      },
      {
        title: "DevOps: CI/CD & Ansible, so it actually ships",
        text: "CI/CD with GitLab or GitHub, provisioning with Ansible and automation so environments are reproducible and deployments are safe and boring.",
      },
      {
        title: "Lead, mentor & legacy expert",
        text: "Writing specifications, mentoring developers, sharing knowledge and taming legacy codebases: I own the outcome, not only the code.",
      },
    ],
  },
  featuredProjects: {
    title: "Featured projects",
    allProjects: "All projects",
  },
  faq: {
    title: "Frequently asked questions",
    items: [
      {
        question: "What kind of role are you looking for?",
        answer:
          "A permanent position as a Laravel and Vue.js Lead Developer, ideally in a startup or a small to mid-sized company where I can own the technical direction.",
      },
      {
        question: "Where can you work from?",
        answer:
          "Full remote from anywhere in Europe, working in English. I live in the Rouen metropolitan area, France, so a hybrid setup is possible around Rouen.",
      },
      {
        question: "Are you more of a backend or a frontend developer?",
        answer:
          "Both, with the same weight. Laravel and Vue.js are equally central to how I build products.",
      },
      {
        question: "Can you work on a legacy codebase?",
        answer:
          "Yes. I spent ten years evolving one client platform from Zend Framework 1 and PHP 5 towards Composer, Git, Vue.js and Tailwind CSS, without a full rewrite.",
      },
      {
        question: "Where can I see your work?",
        answer:
          "The projects page details my role, stack and results on each project, and the blog shares what I learn along the way.",
      },
    ],
  },
  contact: {
    title: "Looking for a Laravel and Vue.js lead?",
    text: "Send me a message on LinkedIn and tell me about your product and your team.",
  },
};

export type HomeText = typeof en;

const fr: HomeText = {
  title: "Bastien Tanésie — Lead Developer Laravel & Vue.js",
  description:
    "Lead Developer Laravel et Vue.js, 15 ans d’expérience en PHP. Ouvert à un CDI\u00a0: télétravail complet en Europe ou hybride autour de Rouen, en France.",
  getInTouch: "Me contacter sur LinkedIn",
  hero: {
    title: "Lead Developer Laravel & Vue.js",
    text: "Je réalise des produits web et j’en pilote le développement de bout en bout, des backends Laravel aux interfaces Vue.js. 15 ans de PHP, et ouvert à un CDI\u00a0: télétravail complet en Europe, ou hybride autour de Rouen, en France.",
    seeProjects: "Voir mes projets",
    portraitAlt: "Portrait illustré de Bastien Tanésie",
  },
  keyFigures: {
    title: "Chiffres clés",
    items: [
      { value: "15 ans", label: "de PHP, de Zend Framework à Laravel" },
      {
        value: "Plus de 20 projets",
        label: "livrés pour des clients, des startups aux marchés publics",
      },
      {
        value: "9 projets",
        label: "menés de bout en bout, de la spécification à la production",
      },
      {
        value: "4 casquettes",
        label: "backend, frontend, DevOps et lead d’équipe",
      },
    ],
  },
  strengths: {
    title: "Ce que j’apporte à votre équipe",
    items: [
      {
        title: "Laravel & PHP côté backend",
        text: "Architecture, modélisation des données et API pour des applications reposant sur MySQL, de la première spécification à la mise en production. Laravel en facilite la maintenance.",
      },
      {
        title: "Vue.js & Tailwind côté frontend",
        text: "Des interfaces développées avec Vue.js et Tailwind CSS sur des plateformes en production. Alpine.js pour les besoins plus légers. J’accorde autant de soin au frontend qu’au backend.",
      },
      {
        title: "DevOps\u00a0: CI/CD & Ansible, pour livrer vraiment",
        text: "CI/CD avec GitLab ou GitHub, provisionnement avec Ansible et automatisation, pour des environnements reproductibles et des déploiements sûrs et sans surprise.",
      },
      {
        title: "Lead, mentor et expert legacy",
        text: "Rédiger des spécifications, accompagner des développeurs, partager mes connaissances et dompter du code legacy\u00a0: je réponds du résultat, pas seulement du code.",
      },
    ],
  },
  featuredProjects: {
    title: "Projets à la une",
    allProjects: "Tous les projets",
  },
  faq: {
    title: "Questions fréquentes",
    items: [
      {
        question: "Quel type de poste recherchez-vous\u00a0?",
        answer:
          "Un CDI en tant que Lead Developer Laravel et Vue.js, idéalement dans une startup ou une PME où je peux porter la direction technique.",
      },
      {
        question: "D’où pouvez-vous travailler\u00a0?",
        answer:
          "En télétravail complet depuis n’importe où en Europe, en anglais. J’habite dans la métropole de Rouen, en France\u00a0: une organisation hybride est donc possible autour de Rouen.",
      },
      {
        question: "Êtes-vous plutôt développeur backend ou frontend\u00a0?",
        answer:
          "Les deux, à parts égales. Laravel et Vue.js sont tout aussi centraux l’un que l’autre dans ma façon de construire des produits.",
      },
      {
        question: "Pouvez-vous intervenir sur une base de code legacy\u00a0?",
        answer:
          "Oui. J’ai passé dix ans à faire évoluer la plateforme d’un client, de Zend Framework 1 et PHP 5 vers Composer, Git, Vue.js et Tailwind CSS, sans réécriture complète.",
      },
      {
        question: "Où puis-je voir votre travail\u00a0?",
        answer:
          "La page Projets détaille mon rôle, la stack et les résultats de chaque projet, et le blog partage ce que j’apprends en chemin.",
      },
    ],
  },
  contact: {
    title: "Vous cherchez un lead Laravel et Vue.js\u00a0?",
    text: "Écrivez-moi sur LinkedIn et parlez-moi de votre produit et de votre équipe.",
  },
};

export const homeText: Record<Locale, HomeText> = { en, fr };
