export const locales = ["en", "fr"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export interface LocaleContext {
  currentLocale?: string | undefined;
}

export function resolveLocale({ currentLocale }: LocaleContext): Locale {
  return locales.find((locale) => locale === currentLocale) ?? defaultLocale;
}
