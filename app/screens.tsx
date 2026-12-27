"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";

type Screen = { label: string; image: StaticImageData; alt: string };

export default function Screens({ project, screens }: { project: string; screens: Screen[] }) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="relative aspect-[8/5] overflow-hidden rounded-xl border border-line bg-panel sm:rounded-2xl">
        {screens.map((screen, index) => <Image key={screen.label} src={screen.image} alt={index === active ? screen.alt : ""} aria-hidden={index !== active} sizes="(min-width: 1480px) 1400px, 100vw" className={`absolute inset-0 size-full object-cover transition-opacity duration-300 motion-reduce:transition-none ${index === active ? "opacity-100" : "opacity-0"}`} />)}
      </div>
      <div role="group" aria-label={`Экраны ${project}`} className="mt-4 flex flex-wrap gap-2">
        {screens.map((screen, index) => <button key={screen.label} type="button" aria-pressed={index === active} onClick={() => setActive(index)} className={`cursor-pointer rounded-full px-4 py-2 text-[15px] font-normal transition-colors ${index === active ? "bg-line text-paper" : "text-muted hover:text-paper"}`}>{screen.label}</button>)}
      </div>
    </div>
  );
}
