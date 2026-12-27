import Link from "next/link";

const advantages = [
  { title: "Coaching that fits you", text: "Coaches ask where you are starting from and where you want to go, then write the plan.", image: "photo-1645361321497-5e44565970e2" },
  { title: "Room to move", text: "Strength, cardio and mobility each have their own area, so you are never waiting in a corridor.", image: "photo-1784798228092-659924b1a15b" },
  { title: "Equipment that works", text: "Modern machines next to free weights and racks. Anything broken is fixed or replaced the same week.", image: "photo-1534438327276-14e5300c3a48" },
  { title: "A friendly floor", text: "People here say hello and share the bench. First-timers are looked after.", image: "photo-1550345332-09e3ac987658" },
];

export default function AdvantagesPage() {
  return (
    <main>
      <section className="relative overflow-hidden px-5 pb-20 pt-40 text-center lg:pb-28 lg:pt-52">
        <div className="pointer-events-none absolute right-0 top-0 h-full w-[34%] -scale-x-100 opacity-70" aria-hidden="true"><div className="rock rock-wall h-full" /></div>
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#0b0b0b_0%,transparent_60%),linear-gradient(270deg,#0b0b0b_0%,transparent_30%)]" />
        <h1 className="relative mx-auto max-w-[820px] font-display text-3xl font-medium uppercase leading-[1.1] sm:text-5xl">What you get at GYM24</h1>
        <p className="relative mx-auto mt-6 max-w-[430px] text-sm leading-[1.45] text-white/75">Four things our members mention most when we ask why they stay.</p>
      </section>
      <section className="grid gap-3 px-5 pb-28 md:grid-cols-2">
        {advantages.map(advantage => <article key={advantage.title} className="relative flex min-h-[420px] flex-col justify-end overflow-hidden p-6 sm:min-h-[520px] sm:p-8">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(https://images.unsplash.com/${advantage.image}?auto=format&fit=crop&w=1200&q=80&sat=-100)` }} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0b] via-[#0b0b0b]/50 to-transparent" />
          <h2 className="relative font-display text-xl font-medium sm:text-2xl">{advantage.title}</h2><p className="relative mt-3 max-w-[400px] text-sm leading-[1.45] text-white/80">{advantage.text}</p>
        </article>)}
      </section>
      <section className="flex flex-col items-center px-5 pb-32 text-center">
        <h2 className="font-display text-2xl font-medium uppercase">Come and see it</h2>
        <Link href="/#trial" className="mt-8 bg-white px-10 py-4 font-display text-sm font-medium text-black transition hover:bg-white/80">Book session</Link>
      </section>
    </main>
  );
}
