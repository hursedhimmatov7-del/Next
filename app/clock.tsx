"use client";

import { useEffect, useState } from "react";

const format = new Intl.DateTimeFormat("ru-RU", { timeZone: "Asia/Dushanbe", hour: "2-digit", minute: "2-digit" });

export default function Clock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => setTime(format.format(new Date()));
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return <span className="tabular-nums">{time ? `сейчас ${time}` : "Таджикистан"}</span>;
}
