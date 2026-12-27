import Link from "next/link";
import Pass from "./pass";
import TrialForm from "./trial-form";

const reasons = [
  { title: "Train with a plan", text: "Your coach builds it around your goals, pace and experience." },
  { title: "Full equipment", text: "Racks, free weights, machines and cardio on one floor." },
  { title: "A team that knows you", text: "The same coaches every week, so nobody starts from zero." },
  { title: "Your own schedule", text: "Come before work, after work or for half an hour at lunch." },
];

const steps = [
  { number: "01", title: "Book a time", text: "Leave your email and choose a day that suits you." },
  { number: "02", title: "Meet your coach", text: "Talk through your goals and any injuries, then look around the gym." },
  { number: "03", title: "Train together", text: "Do a full session with your coach and leave with a plan." },
];

const plans = [
  { name: "START", price: "29", text: "Gym access, locker room and a getting started session." },
  { name: "PLUS", price: "49", text: "Everything in START, group classes and a monthly coach check-in." },
  { name: "UNLIMITED", price: "69", text: "Everything in PLUS, anytime access and a guest pass for a friend." },
];

export default function Home() {
  return (
    <main>
      <section className="relative flex min-h-[760px] flex-col overflow-hidden px-5 pb-8 pt-24 lg:h-screen lg:min-h-[720px]">
        <div className="pointer-events-none absolute inset-0 hidden sm:block" aria-hidden="true">
          <div className="absolute inset-y-0 left-0 z-10 w-[21%]"><div className="rock rock-wall h-full" /></div>
          <div className="absolute inset-y-0 right-0 z-10 w-[21%] -scale-x-100"><div className="rock rock-wall h-full" /></div>
          <div className="absolute inset-0 z-10 bg-[linear-gradient(90deg,#0b0b0b_0%,transparent_22%,transparent_78%,#0b0b0b_100%),linear-gradient(0deg,#0b0b0b_0%,transparent_30%)]" />
        </div>
        <div className="relative z-20 flex flex-1 flex-col items-center justify-center gap-8 sm:flex-row">
          <h1 className="flex w-full justify-between font-display text-[12.5vw] leading-none sm:absolute sm:inset-x-0 sm:top-1/2 sm:mx-auto sm:w-[78%] sm:-translate-y-1/2 sm:text-[7.8vw]"><span className="bg-gradient-to-r from-white/45 to-white bg-clip-text text-transparent">LIFT</span> <span className="bg-gradient-to-l from-white/45 to-white bg-clip-text text-transparent">MORE</span></h1>
          <Pass plan="PLUS" price="49" access="Daily" className="pass-enter relative z-20 w-[min(62vw,54vh,390px)] rotate-[8deg]" />
        </div>
        <div className="relative z-20 mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-[230px] text-base leading-[1.2] tracking-[-0.04em]">Strength, cardio and mobility training with a coach who knows your name.</p>
          <div className="flex flex-col items-start gap-5 sm:items-end sm:text-right"><p className="max-w-[230px] text-base leading-[1.2] tracking-[-0.04em]">Your first session is free. Bring trainers and a bottle of water.</p><Link href="#trial" className="bg-white px-8 py-3.5 font-display text-sm font-medium text-black transition hover:bg-white/80">Book session</Link></div>
        </div>
      </section>

      <section className="px-5 py-28 text-center lg:py-40">
        <h2 className="mx-auto max-w-[830px] font-display text-base font-medium uppercase leading-[1.65] sm:text-xl">GYM24 is a neighbourhood gym for people who want to get stronger without changing their whole life. Good equipment, small classes and coaches who stay on the floor.</h2>
        <Link href="/about" className="mt-12 inline-flex border border-white/40 px-10 py-4 font-display text-sm font-medium transition hover:bg-white hover:text-black">About the gym</Link>
      </section>

      <section className="px-5 pb-28 lg:pb-40">
        <h2 className="text-center font-display text-2xl font-medium uppercase">One pass covers it</h2>
        <div className="mx-auto mt-14 grid max-w-[1240px] items-center gap-12 lg:grid-cols-[1fr_360px_1fr] lg:gap-0">
          <Pass plan="UNLIMITED" price="69" access="24/7" className="mx-auto w-[260px] lg:order-2 lg:w-[360px]" />
          <div className="grid gap-10 sm:grid-cols-2 lg:order-1 lg:grid-cols-1 lg:gap-32">{reasons.slice(0, 2).map(reason => <article key={reason.title} className="lg:border-b lg:border-white/25 lg:pb-6"><h3 className="font-display text-base font-medium">{reason.title}</h3><p className="mt-3 max-w-[270px] text-sm leading-[1.45] text-white/60">{reason.text}</p></article>)}</div>
          <div className="grid gap-10 sm:grid-cols-2 lg:order-3 lg:grid-cols-1 lg:gap-32 lg:text-right">{reasons.slice(2).map(reason => <article key={reason.title} className="lg:border-b lg:border-white/25 lg:pb-6"><h3 className="font-display text-base font-medium">{reason.title}</h3><p className="mt-3 max-w-[270px] text-sm leading-[1.45] text-white/60 lg:ml-auto">{reason.text}</p></article>)}</div>
        </div>
      </section>

      <section className="relative flex min-h-[720px] flex-col justify-between overflow-hidden px-5 pb-20 pt-24 lg:min-h-[860px]">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1645361321497-5e44565970e2?auto=format&fit=crop&w=2000&q=85&sat=-100')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#0b0b0b_0%,transparent_30%,transparent_70%,#0b0b0b_100%)]" />
        <h2 className="relative max-w-[560px] font-display text-[42px] font-medium uppercase leading-[0.95] sm:text-[70px]">Built for every goal</h2>
        <Link href="/advantages" className="relative flex w-full max-w-[415px] gap-4 self-end bg-white p-1 text-[#0b0b0b] transition hover:bg-white/85">
          <div className="w-32 shrink-0 bg-[url('https://images.unsplash.com/photo-1784798228092-659924b1a15b?auto=format&fit=crop&w=400&q=80&sat=-100')] bg-cover bg-center" />
          <div className="flex min-h-[128px] flex-col py-3 pr-4"><h3 className="font-display text-base font-medium">See the gym floor</h3><p className="mt-2 text-sm leading-[1.3] tracking-[-0.03em]">What we have, and how our coaches use it.</p><span className="mt-auto pt-3 text-sm underline underline-offset-4">View advantages</span></div>
        </Link>
      </section>

      <section className="relative overflow-hidden px-5 py-28 lg:py-40">
        <div className="pointer-events-none absolute inset-0 hidden opacity-70 lg:block" aria-hidden="true">
          <div className="absolute inset-y-0 left-0 w-[17%]"><div className="rock rock-wall h-full" /></div>
          <div className="absolute inset-y-0 right-0 w-[17%] -scale-x-100"><div className="rock rock-wall h-full" /></div>
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#0b0b0b_0%,transparent_16%,transparent_84%,#0b0b0b_100%),linear-gradient(0deg,#0b0b0b_0%,transparent_30%,transparent_70%,#0b0b0b_100%)]" />
        </div>
        <div className="relative mx-auto max-w-[860px]">
          <h2 className="text-center font-display text-2xl font-medium uppercase">Your first visit</h2>
          <p className="mx-auto mt-5 max-w-[430px] text-center text-sm leading-[1.45] text-white/75">It takes about an hour and costs nothing. You can decide on a membership afterwards.</p>
          <ol className="mt-20 grid gap-12 sm:grid-cols-3 sm:gap-8">{steps.map(step => <li key={step.number}><span className="font-display text-2xl font-medium">{step.number}</span><h3 className="mt-10 font-display text-base font-medium sm:mt-24">{step.title}</h3><p className="mt-3 max-w-[230px] text-sm leading-[1.45] text-white/60">{step.text}</p></li>)}</ol>
        </div>
      </section>

      <section className="px-5 py-20 lg:py-28">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-5"><h2 className="font-display text-2xl font-medium uppercase">Memberships</h2><Link href="/membership" className="text-sm underline underline-offset-4 hover:text-white/70">Compare all plans</Link></div>
        <div className="border-t border-white/20">
          {plans.map(plan => <Link key={plan.name} href="/membership" className="grid gap-3 border-b border-white/20 py-8 transition hover:bg-white hover:text-black sm:grid-cols-[1fr_1fr_auto] sm:items-center sm:px-5"><h3 className="font-display text-2xl sm:text-4xl">{plan.name}</h3><p className="max-w-[340px] text-sm leading-[1.45] opacity-70">{plan.text}</p><p className="font-display text-2xl sm:text-4xl">${plan.price}<span className="ml-2 font-sans text-sm opacity-70">a month</span></p></Link>)}
        </div>
      </section>

      <section id="trial" className="relative overflow-hidden px-5 pt-28 lg:pt-36">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1791275758311-da3fda92dcca?auto=format&fit=crop&w=2000&q=80&sat=-100')] bg-cover bg-center opacity-35" aria-hidden="true" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#0b0b0b_0%,transparent_30%,transparent_55%,#0b0b0b_100%)]" />
        <div className="relative flex flex-col items-center text-center">
          <h2 className="font-display text-3xl sm:text-[40px]">Start with a free session</h2>
          <p className="mt-5 max-w-[430px] text-sm leading-[1.45] text-white/75">Leave your email and a coach will suggest a few times this week.</p>
          <TrialForm />
          <Pass plan="START" price="29" access="Daily" className="relative z-10 mt-20 w-[240px] text-left sm:w-[300px]" />
          <div className="rock rock-plinth -mt-4 h-[180px] w-[340px] sm:h-[220px] sm:w-[440px]" aria-hidden="true" />
        </div>
      </section>
    </main>
  );
}
