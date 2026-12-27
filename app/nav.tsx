"use client";

import { useEffect, useState } from "react";

const links = [
  { id: "projects", label: "Проекты" },
  { id: "about", label: "Обо мне" },
  { id: "contacts", label: "Контакты" },
];

export default function Nav() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: "-45% 0px -50% 0px" });

    ["top", ...links.map(link => link.id)].forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Разделы" className="flex gap-4 sm:gap-7">
      {links.map(link => <a key={link.id} href={`#${link.id}`} aria-current={active === link.id ? "true" : undefined} className={`py-2 transition-colors hover:text-paper ${active === link.id ? "text-paper" : "text-muted"}`}>{link.label}</a>)}
    </nav>
  );
}
