"use client";

import Image from "next/image";
import { hasLocale, useLocale, useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const pages = [
  { path: "/", label: "home" },
  { path: "/projects", label: "projects" },
  { path: "/contacts", label: "contacts" },
] as const;

export default function SiteHeader() {
  const translate = useTranslations("site");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  function changeLanguage(language: string) {
    if (hasLocale(routing.locales, language)) {
      router.replace(pathname, { locale: language });
    }
  }

  return (
    <header className="relative z-10 border-b border-[#3c242c] bg-[#0b0b10]">
      <div className="m-auto flex w-[90%] max-w-320 flex-wrap items-center justify-between gap-x-4 gap-y-3 py-3 md:min-h-19 md:flex-nowrap md:gap-x-7 md:py-0">
        <Link href="/" className="flex items-center gap-3" aria-label={translate("name")}>
          <span className="relative size-10 overflow-hidden rounded border border-[#6a2d38] bg-black md:size-11">
            <Image src="/portfolio/katana.jpg" alt="" fill sizes="44px" className="scale-125 object-cover object-top" />
          </span>
          <span className="font-display text-xl font-semibold tracking-[0.15em] md:text-2xl">
            KHURSHED<span className="text-[#ff525d]">.</span>H
          </span>
        </Link>

        <nav aria-label={translate("navigation")} className="order-last flex w-full items-center justify-between gap-2 border-t border-white/10 pt-2 md:order-0 md:w-auto md:justify-center md:gap-2 md:border-0 md:pt-0">
          {pages.map((page) => (
            <Link
              key={page.path}
              href={page.path}
              aria-current={pathname === page.path ? "page" : undefined}
              className="rounded px-2.5 py-2 text-sm text-[#c7bac1] transition-colors duration-300 hover:text-white aria-[current=page]:bg-[#30171e] aria-[current=page]:text-[#ff777e] md:px-4"
            >
              {translate(page.label)}
            </Link>
          ))}
        </nav>

        <div className="relative">
          <select
            aria-label={translate("language")}
            className="h-10 cursor-pointer appearance-none rounded border border-[#443139] bg-[#151219] py-1 pl-3 pr-7 text-sm text-[#f5eff0] transition-colors duration-300 hover:border-[#f14f58]"
            value={locale}
            onChange={(event) => changeLanguage(event.currentTarget.value)}
          >
            <option value="ru" lang="ru">RU</option>
            <option value="en" lang="en">EN</option>
            <option value="tg" lang="tg">TJ</option>
          </select>
          <span aria-hidden="true" className="pointer-events-none absolute top-[43%] right-3 size-1.5 rotate-45 border-r border-b border-[#77eedc]" />
        </div>
      </div>
    </header>
  );
}
