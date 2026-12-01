import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["ru", "en", "tg"],
  defaultLocale: "ru",
  localeDetection: false,
});
