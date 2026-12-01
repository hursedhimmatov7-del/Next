import type { Metadata } from "next";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const translate = await getTranslations("site");
  return { title: translate("contacts") };
}

export default function Contacts() {
  const site = useTranslations("site");
  const translate = useTranslations("contacts");

  const contacts = [
    {
      label: translate("email"),
      value: "hursedhimmatov7@gmail.com",
      link: "mailto:hursedhimmatov7@gmail.com",
    },
    {
      label: translate("phone"),
      value: "+992 101-101-394",
      link: "tel:+992101101394",
    },
    {
      label: "Telegram",
      value: "@zeninxh",
      link: "https://t.me/zeninxh",
    },
  ];

  return (
    <main>
      <section className="inner-hero border-b border-[#45212d]">
        <div className="m-auto w-[90%] max-w-320 py-12 lg:py-17">
          <h1 className="font-display text-[clamp(3.15rem,8vw,6.5rem)] leading-none font-semibold tracking-[-0.035em] text-[#ff6370] uppercase">
            {site("contacts")}
          </h1>
          <p className="mt-5 max-w-142 text-base leading-relaxed text-[#e2d5dc] md:text-lg">{translate("intro")}</p>
        </div>
      </section>

      <section aria-label={site("contacts")} className="m-auto flex w-[90%] max-w-320 flex-col items-start justify-between gap-6 py-10 lg:flex-row lg:items-stretch lg:gap-9 lg:py-14">
        <address className="flex w-full flex-col gap-3 not-italic lg:w-[58%]">
          {contacts.map((contact) => (
            <a
              key={contact.link}
              href={contact.link}
              className="flex flex-1 flex-col items-start gap-2 rounded-lg border border-[#442c39] border-l-[#a84254] bg-[#141019] px-5 py-4 transition-colors duration-300 hover:border-[#83f8e5] md:px-6 md:py-5"
            >
              <span className="text-sm text-[#c9bec6]">{contact.label}</span>
              <span className="font-mono text-[clamp(.875rem,2vw,1.15rem)] break-all text-[#83f8e5]">{contact.value}</span>
            </a>
          ))}
        </address>

        <div className="relative min-h-62 w-full overflow-hidden rounded-lg border border-[#442c39] bg-[#0d0910] lg:w-[39%]">
          <Image src="/portfolio/katana.jpg" alt="" fill loading="eager" sizes="(max-width: 1023px) 90vw, 480px" className="object-cover object-[center_36%]" />
          <div className="pointer-events-none absolute inset-0 border-t border-[#e44f6359] bg-linear-to-r from-[#110717a0] via-transparent to-[#110717a0]" />
        </div>
      </section>
    </main>
  );
}
