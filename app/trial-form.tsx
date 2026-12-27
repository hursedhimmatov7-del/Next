"use client";

import { FormEvent, useState } from "react";

export default function TrialForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) return <p role="status" className="mt-9 border border-white/25 px-6 py-4 text-sm">Thanks. A coach will write to you to pick a time.</p>;

  return (
    <form onSubmit={handleSubmit} className="mt-9 flex w-full max-w-[490px] flex-col sm:flex-row">
      <label htmlFor="email" className="sr-only">Email</label>
      <input id="email" type="email" name="email" required autoComplete="email" placeholder="Enter your email" className="h-14 shrink-0 border border-white/25 bg-[#0b0b0b]/80 px-5 text-sm outline-none placeholder:text-white/55 focus:border-white sm:flex-1" />
      <button type="submit" className="h-14 shrink-0 bg-white px-8 font-display text-sm font-medium text-black transition hover:bg-white/80">Book session</button>
    </form>
  );
}
