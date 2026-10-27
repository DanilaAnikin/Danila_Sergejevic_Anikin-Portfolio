export const locales = ["en", "cs", "ru", "de", "es", "fr"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const siteUrl = "https://anikin.cz";

export const localeNames: Record<Locale, string> = {
  en: "English",
  cs: "Čeština",
  ru: "Русский",
  de: "Deutsch",
  es: "Español",
  fr: "Français",
};

export const ogLocales: Record<Locale, string> = {
  en: "en_US",
  cs: "cs_CZ",
  ru: "ru_RU",
  de: "de_DE",
  es: "es_ES",
  fr: "fr_FR",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

// English lives at the root; every other language gets its own prefix.
export function localePath(locale: Locale): string {
  return locale === defaultLocale ? "/" : `/${locale}`;
}

export function languageAlternates(): Record<string, string> {
  const entries = locales.map((locale) => [locale, localePath(locale)]);
  return { ...Object.fromEntries(entries), "x-default": "/" };
}
