import { getRequestConfig } from "next-intl/server";
import { locale as getRouteLocale } from "next/root-params";
import english from "../messages/en.json";
import russian from "../messages/ru.json";
import tajik from "../messages/tg.json";

async function loadTranslations() {
  const language = await getRouteLocale();

  if (language === "tg") {
    return { locale: "tg", messages: tajik };
  }

  if (language === "en") {
    return { locale: "en", messages: english };
  }

  return { locale: "ru", messages: russian };
}

export default getRequestConfig(loadTranslations);
