import type { Locale } from "./locale";

const en = {
  title: "Credits",
  description: "Tools, libraries and services this site relies on.",
};

export type CreditsText = typeof en;

const fr: CreditsText = {
  title: "Crédits",
  description:
    "Les outils, bibliothèques et services sur lesquels ce site repose.",
};

export const creditsText: Record<Locale, CreditsText> = { en, fr };
