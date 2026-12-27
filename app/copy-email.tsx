"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [text, setText] = useState("Скопировать");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setText("Скопировано");
    } catch {
      setText("Не удалось скопировать");
    }
    setTimeout(() => setText("Скопировать"), 2000);
  }

  return <button type="button" onClick={copy} aria-live="polite" className="w-fit cursor-pointer py-2 text-base text-muted transition-colors hover:text-paper">{text}</button>;
}
