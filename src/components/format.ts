import type { Locale } from "@/content/i18n";

// English dates follow British order and the 24-hour clock; month names stay
// American because en-GB abbreviates September as "Sept".
const intlLocale = (locale: Locale) => (locale === "en" ? "en-GB" : locale);
const monthLocale = (locale: Locale) => (locale === "en" ? "en-US" : locale);

const month = (value: string) => new Date(`${value}-01T00:00:00Z`);

export function formatMonthRange(locale: Locale, start: string, end: string | undefined, present: string) {
  const format = new Intl.DateTimeFormat(monthLocale(locale), { month: "short", year: "numeric", timeZone: "UTC" });

  if (!end) return `${format.format(month(start))} – ${present}`;
  return format.formatRange(month(start), month(end));
}

export function formatRenderTime(locale: Locale, at: Date) {
  const options = { timeZone: "Europe/Prague" } as const;

  return {
    date: new Intl.DateTimeFormat(intlLocale(locale), { ...options, dateStyle: "long" }).format(at),
    time: new Intl.DateTimeFormat(intlLocale(locale), { ...options, timeStyle: "medium" }).format(at),
  };
}

export function formatDecimal(locale: Locale, value: number) {
  return new Intl.NumberFormat(intlLocale(locale), { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
}
