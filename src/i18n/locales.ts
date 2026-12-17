/** Top 20 web languages (W3Techs, Dec 2026). Order = switcher order. */
export const LOCALES = [
  "en", "es", "de", "ja", "fr", "pt", "ru", "it", "nl", "pl",
  "tr", "id", "zh", "fa", "cs", "vi", "ko", "ar", "uk", "hu",
] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const RTL_LOCALES: readonly Locale[] = ["ar", "fa"];

export const isRtl = (locale: string) => (RTL_LOCALES as readonly string[]).includes(locale);

/** Endonyms shown in the language switcher. */
export const LOCALE_NAMES: Record<Locale, string> = {
  en: "English",
  es: "Español",
  de: "Deutsch",
  ja: "日本語",
  fr: "Français",
  pt: "Português",
  ru: "Русский",
  it: "Italiano",
  nl: "Nederlands",
  pl: "Polski",
  tr: "Türkçe",
  id: "Bahasa Indonesia",
  zh: "中文",
  fa: "فارسی",
  cs: "Čeština",
  vi: "Tiếng Việt",
  ko: "한국어",
  ar: "العربية",
  uk: "Українська",
  hu: "Magyar",
};

/** BCP-47 tags for OpenGraph / hreflang. */
export const OG_LOCALES: Record<Locale, string> = {
  en: "en_US", es: "es_ES", de: "de_DE", ja: "ja_JP", fr: "fr_FR", pt: "pt_BR", ru: "ru_RU",
  it: "it_IT", nl: "nl_NL", pl: "pl_PL", tr: "tr_TR", id: "id_ID", zh: "zh_CN", fa: "fa_IR",
  cs: "cs_CZ", vi: "vi_VN", ko: "ko_KR", ar: "ar_SA", uk: "uk_UA", hu: "hu_HU",
};
