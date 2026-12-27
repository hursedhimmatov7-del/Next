const trainers = [
  { name: "Maya Reed", focus: "Strength and conditioning", image: "photo-1534528741775-53994a69daeb" },
  { name: "Jordan Lee", focus: "Personal training", image: "photo-1500648767791-00dcc994a43e" },
  { name: "Alex Morgan", focus: "Functional fitness", image: "photo-1506794778202-cad84cf45f1d" },
  { name: "Sam Taylor", focus: "Mobility and recovery", image: "photo-1531123897727-8f129e1688ce" },
];

export default function AboutPage() {
  return (
    <main>
      <section className="relative flex min-h-[640px] items-end overflow-hidden px-5 pb-16 lg:min-h-[820px]">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1784798228092-659924b1a15b?auto=format&fit=crop&w=2000&q=85&sat=-100')] bg-cover bg-center opacity-80" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#0b0b0b_0%,transparent_60%)]" />
        <h1 className="relative max-w-[760px] font-display text-[40px] font-medium uppercase leading-[0.95] sm:text-[70px]">Stronger feels good</h1>
      </section>
      <section className="grid gap-10 px-5 py-20 lg:grid-cols-2 lg:py-32">
        <h2 className="max-w-[520px] font-display text-xl font-medium uppercase leading-[1.4] sm:text-2xl">Training should fit into your life, not take it over</h2>
        <div className="max-w-[520px] space-y-5 text-base leading-[1.55] text-white/75"><p>GYM24 is a place to move at your own pace and learn something new. You do not need to be in shape before you walk in.</p><p>Coaches spend their shifts on the floor, not behind a desk. Ask them to check a lift, change an exercise or help you plan the month.</p></div>
      </section>
      <section className="px-5 pb-32">
        <h2 className="mb-10 font-display text-2xl font-medium uppercase">Coaches</h2>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{trainers.map(trainer => <article key={trainer.name}><div role="img" aria-label={trainer.name} className="aspect-[4/5] bg-cover bg-center brightness-75" style={{ backgroundImage: `url(https://images.unsplash.com/${trainer.image}?auto=format&fit=crop&w=700&q=80&sat=-100)` }} /><h3 className="mt-4 font-display text-sm font-medium sm:text-base">{trainer.name}</h3><p className="mt-1 text-sm text-white/60">{trainer.focus}</p></article>)}</div>
      </section>
    </main>
  );
}
