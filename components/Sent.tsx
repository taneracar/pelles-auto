"use client";

import { useEffect, useRef } from "react";

export function Sent({ title, text, again, onAgain }: { title: string; text: string; again: string; onAgain: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => box.current?.focus(), []);
  return (
    <div ref={box} tabIndex={-1} role="status" className="page-in bg-yellow p-8 outline-none! sm:p-12">
      <h2>{title}</h2>
      <p className="mt-4 max-w-xl text-lg">{text}</p>
      <button type="button" onClick={onAgain} className="link mt-8">{again}</button>
    </div>
  );
}
