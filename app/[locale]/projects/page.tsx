import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const translate = await getTranslations("site");
  return { title: translate("projects") };
}

export default function Projects() {
  const site = useTranslations("site");
  const translate = useTranslations("projects");

  const projects = [
    {
      title: "Flowlane",
      category: translate("flowlaneCategory"),
      description: translate("flowlaneDescription"),
      link: "https://github.com/mrurazaliev/flowlane",
      action: translate("repository"),
      art: "workflow",
    },
    {
      title: translate("debtTitle"),
      category: translate("debtCategory"),
      description: translate("debtDescription"),
      link: "https://github.com/hursedhimmatov7-del/reactweek2_and_week3",
      action: translate("repository"),
      art: "finance",
    },
    {
      title: translate("medicalTitle"),
      category: translate("medicalCategory"),
      description: translate("medicalDescription"),
      link: "https://vikingstrong.github.io/Exam-4/",
      action: translate("website"),
      art: "medical",
    },
  ];

  return (
    <main>
      <section className="inner-hero border-b border-[#45212d]">
        <div className="m-auto w-[90%] max-w-320 py-12 lg:py-17">
          <h1 className="font-display text-[clamp(3.15rem,8vw,6.5rem)] leading-none font-semibold tracking-[-0.035em] text-[#ff6370] uppercase">
            {site("projects")}
          </h1>
          <p className="mt-5 max-w-142 text-base leading-relaxed text-[#e2d5dc] md:text-lg">{translate("intro")}</p>
        </div>
      </section>

      <section aria-label={site("projects")} className="m-auto grid w-[90%] max-w-320 gap-5 py-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-6 lg:py-14">
        {projects.map((project) => (
          <article key={project.link} className="flex flex-col overflow-hidden rounded-lg border border-[#442c39] bg-[#141019] transition-colors duration-300 hover:border-[#a75262]">
            <div className={"project-art project-art--" + project.art} aria-hidden="true">
              <span />
              <span />
              <span />
            </div>

            <div className="flex flex-1 flex-col items-start p-5 md:p-6">
              <p className="font-mono text-sm text-[#83f8e5]">{project.category}</p>
              <h2 className="mt-2 font-display text-3xl leading-tight font-medium text-[#fff4f3]">{project.title}</h2>
              <p className="mt-3 mb-6 text-base leading-relaxed text-[#c9bec6]">{project.description}</p>
              <a
                href={project.link}
                className="mt-auto rounded border border-[#725064] px-4 py-2.5 text-sm font-semibold text-[#f7e1e7] transition-colors duration-300 hover:border-[#ff7782] hover:text-[#ff7782]"
              >
                {project.action}
              </a>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
