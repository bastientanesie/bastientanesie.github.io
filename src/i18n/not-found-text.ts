import type { Locale } from "./locale";

const en = {
  title: "Page not found",
  description: "The requested page does not exist.",
  text: "The page you are looking for does not exist or has moved.",
  backHome: "Back to the home page",
};

export type NotFoundText = typeof en;

const fr: NotFoundText = {
  title: "Page introuvable",
  description: "La page demandée n’existe pas.",
  text: "La page que vous cherchez n’existe pas ou a été déplacée.",
  backHome: "Retour à l’accueil",
};

export const notFoundText: Record<Locale, NotFoundText> = { en, fr };
