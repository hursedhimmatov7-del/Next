"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/advantages", label: "Advantages" },
  { href: "/", label: "GYM24", logo: true },
  { href: "/membership", label: "Membership" },
  { href: "/about", label: "About" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation" className="grid grid-cols-[1fr_1fr_auto_1fr_1fr] items-center gap-x-2 text-[11px] tracking-[-0.04em] sm:text-sm">
      {links.map((link, index) => link.logo
        ? <Link key={link.label} href={link.href} aria-label="GYM24 home" className="px-1 font-logo text-base font-semibold tracking-normal sm:text-xl">{link.label}</Link>
        : <Link key={link.label} href={link.href} aria-current={pathname === link.href ? "page" : undefined} className={`w-fit py-2 transition hover:text-white ${pathname === link.href ? "text-white" : "text-white/55"} ${index === 1 || index === 3 ? "justify-self-center" : ""} ${index === 4 ? "justify-self-end" : ""}`}>{link.label}</Link>)}
    </nav>
  );
}
