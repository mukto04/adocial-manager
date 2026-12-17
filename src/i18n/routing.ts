import { defineRouting } from "next-intl/routing";
import { DEFAULT_LOCALE, LOCALES } from "@/i18n/locales";

export const routing = defineRouting({
  locales: LOCALES,
  defaultLocale: DEFAULT_LOCALE,
  // English keeps today's URLs (/pricing); others are prefixed (/de/pricing).
  localePrefix: "as-needed",
});
