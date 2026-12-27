import Clock from "./clock";
import CopyEmail from "./copy-email";
import Nav from "./nav";
import Screens from "./screens";
import Sun from "./sun";
import flowBoard from "./shots/flow-board.webp";
import flowCycles from "./shots/flow-cycles.webp";
import flowLanding from "./shots/flow-landing.webp";
import karzDebts from "./shots/karz-debts.webp";
import karzLanding from "./shots/karz-landing.webp";
import karzOverview from "./shots/karz-overview.webp";

const email = "hursedhimmatov7@gmail.com";

const projects = [
  {
    name: "Karzgirak",
    link: "https://github.com/hursedhimmatov7-del/Karzgirak",
    text: "Учёт личных долгов: кто кому должен, сколько и к какому сроку.",
    details: [
      { title: "Что внутри", text: "Обзор с балансом, долги с частичными платежами, контакты по папкам, перевод интерфейса, тёмная и светлая тема." },
      { title: "Данные", text: "Запросы к серверу через TanStack Query и axios, вход с обновлением токенов." },
      { title: "Стек", text: "React, TypeScript, TanStack Query, React Hook Form, Zod, Tailwind" },
    ],
    screens: [
      { label: "Обзор", image: karzOverview, alt: "Обзор Karzgirak: баланс, сроки возврата и состояние долгов" },
      { label: "Долги", image: karzDebts, alt: "Список долгов Karzgirak с фильтрами и карточками" },
      { label: "Главная", image: karzLanding, alt: "Главная страница Karzgirak" },
    ],
  },
  {
    name: "Flowlane",
    link: "https://github.com/mrurazaliev/flowlane",
    text: "Распределение задач в команде: доска, спринты и модули в одном месте.",
    details: [
      { title: "Моя часть", text: "Пространства и приглашения, проекты, циклы, модули, перетаскивание задач и уведомления." },
      { title: "Команда", text: "Делали вдвоём, каждый вёл свои разделы. Код объединяли через pull request." },
      { title: "Стек", text: "Next.js, TypeScript, TanStack Query, Zustand, React Hook Form, Zod, Tailwind" },
    ],
    screens: [
      { label: "Доска", image: flowBoard, alt: "Доска Flowlane с задачами в четырёх колонках" },
      { label: "Циклы", image: flowCycles, alt: "Активные циклы Flowlane с прогрессом" },
      { label: "Главная", image: flowLanding, alt: "Главная страница Flowlane" },
    ],
  },
];

const skills = [
  { title: "Вёрстка", items: "HTML, CSS, Tailwind, Sass" },
  { title: "Языки", items: "JavaScript, TypeScript, немного C++" },
  { title: "Фреймворки", items: "React, Next.js" },
  { title: "Состояние", items: "Zustand, Jotai" },
  { title: "Запросы", items: "TanStack Query, RTK Query" },
];

export default function Home() {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-20 bg-night/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1480px] items-center justify-between px-5 text-[15px] sm:px-10">
          <a href="#top" className="hidden py-2 font-normal sm:block">Хуршед Химматов</a>
          <Nav />
        </div>
      </header>

      <main>
        <section id="top" className="relative h-svh min-h-[660px] overflow-hidden">
          <Sun />
          <div className="relative mx-auto flex h-full max-w-[1480px] flex-col justify-end px-5 pb-10 sm:px-10 lg:justify-center lg:pb-0 lg:pt-10">
            <h1 className="text-[clamp(3.1rem,7.6vw,7.5rem)] font-medium leading-[0.98] tracking-[-0.045em]">Хуршед<br />Химматов</h1>
            <p className="mt-6 max-w-[25em] text-lg lg:max-w-[19em] xl:max-w-[25em] leading-relaxed sm:text-xl lg:mt-9">Junior frontend developer из Душанбе. Делаю интерфейсы на React, Next.js и TypeScript.</p>
            <div className="mt-8 flex flex-wrap gap-3 lg:mt-10">
              <a href="https://t.me/zenonxh" target="_blank" rel="noreferrer" className="rounded-full bg-paper px-6 py-3.5 font-normal text-night transition-colors hover:bg-sun">Написать в Telegram</a>
              <a href="#projects" className="rounded-full border border-paper/35 bg-night/60 px-6 py-3.5 font-normal transition-colors hover:border-paper">Смотреть проекты</a>
            </div>
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-[1480px] px-5 pt-24 sm:px-10 lg:pt-36">
          <h2 className="text-4xl font-medium tracking-[-0.035em] sm:text-6xl">Проекты</h2>
          {projects.map(project => <article key={project.name} className="pt-14 pb-12 lg:pt-20 lg:pb-20">
            <div className="mb-8 grid gap-x-10 gap-y-4 lg:grid-cols-[1fr_1fr_auto] lg:items-baseline">
              <h3 className="text-3xl font-medium tracking-[-0.03em] sm:text-4xl">{project.name}</h3>
              <p className="max-w-[30em] text-lg leading-relaxed">{project.text}</p>
              <a href={project.link} target="_blank" rel="noreferrer" aria-label={`Код ${project.name} на GitHub`} className="w-fit rounded-full border border-paper/35 px-5 py-2.5 font-normal transition-colors hover:border-paper hover:bg-paper hover:text-night">Код на GitHub</a>
            </div>
            <Screens project={project.name} screens={project.screens} />
            <dl className="mt-8 grid gap-x-10 gap-y-7 md:grid-cols-3">
              {project.details.map(detail => <div key={detail.title}><dt className="font-normal">{detail.title}</dt><dd className="mt-2 max-w-[34em] leading-relaxed text-muted">{detail.text}</dd></div>)}
            </dl>
          </article>)}
        </section>

        <section id="about" className="mx-auto grid max-w-[1480px] gap-x-10 gap-y-14 px-5 py-24 sm:px-10 lg:grid-cols-2 lg:py-36">
          <div>
            <h2 className="text-4xl font-medium tracking-[-0.035em] sm:text-6xl">Обо мне</h2>
            <p className="mt-8 max-w-[26em] text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">Мне 21 год, живу в Душанбе. Занимаюсь фронтендом: верстаю страницы, собираю кабинеты с формами и таблицами, подключаю их к API.</p>
            <p className="mt-6 max-w-[34em] leading-relaxed text-muted">Хуршед по-таджикски значит «солнце». Поэтому на первом экране солнце, собранное из названий технологий, с которыми я работаю.</p>
          </div>
          <dl className="self-end">
            {skills.map(skill => <div key={skill.title} className="grid gap-1 border-t border-line py-5 sm:grid-cols-[10rem_1fr] sm:items-baseline"><dt className="text-muted">{skill.title}</dt><dd className="text-xl font-normal">{skill.items}</dd></div>)}
          </dl>
        </section>
      </main>

      <footer id="contacts" className="bg-panel">
        <div className="mx-auto max-w-[1480px] px-5 pt-24 pb-10 sm:px-10 lg:pt-32">
          <h2 className="text-4xl font-medium tracking-[-0.035em] sm:text-6xl">Контакты</h2>
          <div className="mt-10 flex flex-wrap items-baseline gap-x-8 gap-y-1">
            <a href={`mailto:${email}`} className="text-[clamp(1.25rem,3.6vw,3.25rem)] tracking-[-0.03em] underline decoration-paper/30 decoration-1 underline-offset-[0.25em] transition-colors hover:decoration-sun">{email}</a>
            <CopyEmail email={email} />
          </div>
          <div className="mt-20 flex flex-col gap-x-10 gap-y-3 sm:flex-row sm:items-center lg:mt-28">
            <a href="https://t.me/zenonxh" target="_blank" rel="noreferrer" className="w-fit py-1 font-normal transition-colors hover:text-sun">Telegram: @zenonxh</a>
            <a href="https://github.com/hursedhimmatov7-del" target="_blank" rel="noreferrer" className="w-fit py-1 font-normal transition-colors hover:text-sun">GitHub: hursedhimmatov7-del</a>
            <p className="text-muted sm:ml-auto">Душанбе, <Clock /></p>
          </div>
        </div>
      </footer>
    </>
  );
}
