import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const skills = ["JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "SCSS"];

export default function Home() {
  const translate = useTranslations("home");

  return (
    <main>
      <section className="relative isolate overflow-hidden border-b border-[#45212d]">
        <Image
          src="/portfolio/neo-kyoto.webp"
          alt=""
          fill
          preload
          sizes="100vw"
          className="-z-20 object-cover object-[65%_40%] lg:object-[center_44%]"
        />
        <div className="hero-shade absolute inset-0 -z-10" />

        <div className="relative m-auto flex w-[90%] max-w-320 flex-col items-start justify-between gap-12 py-13 lg:min-h-155 lg:flex-row lg:items-center lg:gap-8 lg:py-17">
          <div className="max-w-168">
            <p className="mb-5 flex items-center gap-3 font-mono text-sm font-medium tracking-[0.17em] text-[#83f8e5] uppercase">
              <span aria-hidden="true" className="h-px w-8 bg-[#83f8e5]" />
              Frontend Developer
            </p>
            <h1 className="font-display text-[clamp(3.15rem,7.7vw,7.2rem)] leading-none font-semibold tracking-[-0.045em] uppercase">
              <span className="block">{translate("firstName")}</span>
              <span className="block pb-2 text-[#ff515d]">{translate("lastName")}</span>
            </h1>
            <p className="mt-4 max-w-117 text-base leading-relaxed text-[#e1d4db] md:mt-6 md:text-lg">
              {translate("intro")}
            </p>
            <div className="mt-7 flex flex-wrap gap-3 md:mt-9">
              <Link
                href="/projects"
                className="rounded bg-[#ff515d] px-5 py-3 text-sm font-semibold text-[#16080b] shadow-[0_0_28px_#ff515d45] transition-colors duration-300 hover:bg-[#ff8189] md:px-6 md:py-3.5"
              >
                {translate("projectsLink")}
              </Link>
              <Link
                href="/contacts"
                className="rounded border border-[#ed9aa56b] bg-[#110d16bd] px-5 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:border-[#83f8e5] hover:text-[#83f8e5] md:px-6 md:py-3.5"
              >
                {translate("contactsLink")}
              </Link>
            </div>
          </div>

          <figure className="relative w-[78%] max-w-73 self-center border border-[#ff778369] bg-[#170e1c] p-2.5 shadow-[0_0_55px_#210b20a0] sm:w-[58%] lg:mr-7 lg:w-[31%] lg:max-w-83 lg:shrink-0">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/portfolio/portrait.webp"
                alt={translate("portrait")}
                fill
                loading="eager"
                sizes="(max-width: 639px) 75vw, 350px"
                className="scale-[1.36] rotate-[18deg] object-cover object-center brightness-[.83] saturate-[.85]"
              />
              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#120a1f9c] to-transparent" />
            </div>
            <span aria-hidden="true" className="absolute -top-px -left-px size-5 border-t-2 border-l-2 border-[#ff6975]" />
            <span aria-hidden="true" className="absolute -right-px -bottom-px size-5 border-r-2 border-b-2 border-[#83f8e5]" />
          </figure>
        </div>
      </section>

      <section className="m-auto flex w-[90%] max-w-320 flex-col items-start justify-between gap-8 py-13 lg:flex-row lg:gap-12 lg:py-16">
        <div className="w-full lg:w-[53%]">
          <h2 className="font-display text-4xl font-medium text-[#fff4f3] uppercase md:text-5xl">{translate("about")}</h2>
          <p className="mt-5 max-w-156 text-base leading-relaxed text-[#c9bec6] md:text-lg">
            {translate("education")}
          </p>
        </div>

        <div className="w-full rounded-lg border border-[#3f2b37] bg-[#141019] p-5 md:p-7 lg:w-[39%]">
          <h2 className="font-display text-2xl font-medium text-[#83f8e5] uppercase">{translate("stack")}</h2>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {skills.map((skill) => (
              <li key={skill} className="rounded border border-[#533341] bg-[#211620] px-3 py-1.5 font-mono text-sm text-[#efdee7]">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
