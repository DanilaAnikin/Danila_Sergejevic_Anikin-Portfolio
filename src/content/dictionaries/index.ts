import type { Locale } from "../i18n";
import type { Dictionary } from "../types";
import { cs } from "./cs";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { ru } from "./ru";

const dictionaries: Record<Locale, Dictionary> = { en, cs, ru, de, es, fr };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
