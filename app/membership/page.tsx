import Link from "next/link";
import Pass from "../pass";

const plans = [
  { name: "START", price: "29", access: "Daily", description: "For training on your own.", items: ["Gym access", "Locker room", "Getting started session"] },
  { name: "PLUS", price: "49", access: "Daily", description: "For training with some guidance.", items: ["Everything in START", "Group classes", "Monthly coach check-in"] },
  { name: "UNLIMITED", price: "69", access: "24/7", description: "For training at any hour.", items: ["Everything in PLUS", "Anytime access", "Bring a friend"] },
];

export default function MembershipPage() {
  return (
    <main>
      <section className="relative overflow-hidden px-5 pb-16 pt-40 text-center lg:pb-24 lg:pt-52">
        <div className="pointer-events-none absolute right-0 top-0 h-full w-[34%] -scale-x-100 opacity-70" aria-hidden="true"><div className="rock rock-wall h-full" /></div>
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#0b0b0b_0%,transparent_60%),linear-gradient(270deg,#0b0b0b_0%,transparent_30%)]" />
        <h1 className="relative font-display text-3xl font-medium uppercase leading-[1.1] sm:text-5xl">Memberships</h1>
        <p className="relative mx-auto mt-6 max-w-[430px] text-sm leading-[1.45] text-white/75">Pay monthly and change plan whenever you need to.</p>
      </section>
      <section className="grid gap-3 px-5 lg:grid-cols-3">
        {plans.map(plan => <article key={plan.name} className="relative flex min-h-[460px] overflow-hidden border border-white/15 p-6 sm:p-8">
          <div className="relative z-10 flex w-[54%] flex-col items-start"><h2 className="font-display text-xl font-medium">{plan.name}</h2><p className="mt-3 text-sm leading-[1.45] text-white/60">{plan.description}</p><p className="mt-8 font-display text-3xl">${plan.price}<span className="ml-2 font-sans text-sm text-white/60">a month</span></p><ul className="mb-8 mt-8 space-y-2 text-sm text-white/80">{plan.items.map(item => <li key={item}>{item}</li>)}</ul><Link href="/#trial" aria-label={`Try ${plan.name}`} className="mt-auto border border-white/50 px-6 py-3.5 font-display text-xs font-medium transition hover:bg-white hover:text-black">Try it free</Link></div>
          <div className="absolute bottom-0 right-3 flex w-[42%] max-w-[210px] flex-col items-center" aria-hidden="true"><Pass plan={plan.name} price={plan.price} access={plan.access} className="relative z-10 w-[84%]" /><div className="rock rock-plinth -mt-2 h-[130px] w-full" /></div>
        </article>)}
      </section>
      <p className="px-5 pb-32 pt-8 text-sm text-white/60">Not sure which one to pick? Come to a free session and ask your coach.</p>
    </main>
  );
}
