import type { Metadata } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { routing } from "@/i18n/routing";
import SiteHeader from "../site-header";
import "../globals.css";

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const translate = await getTranslations("site");

  return {
    title: {
      default: translate("title"),
      template: `%s | ${translate("name")}`,
    },
    description: translate("description"),
    icons: { icon: "/portfolio/katana.jpg" },
  };
}

export default async function RootLayout(props: LocaleLayoutProps) {
  const { locale } = await props.params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const translate = await getTranslations("site");

  return (
    <html lang={locale}>
      <body className="flex min-h-dvh flex-col bg-[#0b0b10] text-[#f5eff0] antialiased">
        <NextIntlClientProvider>
          <SiteHeader />
          {props.children}
          <footer className="mt-auto border-t border-white/10">
            <div className="m-auto flex w-[90%] max-w-320 flex-wrap items-center justify-between gap-4 py-6 text-sm text-[#bdb3ba]">
              <span>{translate("name")} <span className="mx-2 text-[#f14f58]">/</span> Frontend Developer</span>
              <a
                className="font-mono transition-colors duration-300 hover:text-[#77eedc]"
                href="https://github.com/hursedhimmatov7-del"
              >
                GitHub
              </a>
            </div>
          </footer>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
