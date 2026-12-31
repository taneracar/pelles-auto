"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import { history } from "@/content/history";
import type { Lang } from "@/lib/i18n";
import { Photo } from "./Fill";

gsap.registerPlugin(ScrollTrigger);

/** Two photos of the same spot; the slider moves the line between them. */
export function Compare({ lang }: { lang: Lang }) {
  const [at, setAt] = useState(50);
  const box = useRef<HTMLDivElement>(null);

  // Sweeps across once on arrival, to show that it moves.
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const p = { at: 92 };
      gsap.to(p, { at: 50, duration: 1.6, ease: "power3.inOut", onUpdate: () => setAt(p.at), scrollTrigger: { trigger: box.current, start: "top 65%", once: true } });
    });
    return () => mm.revert();
  }, []);

  const { then, now, label } = history.compare;
  return (
    <div ref={box} className="relative aspect-[4/5] overflow-hidden sm:aspect-[16/9]">
      <Photo lang={lang} slot={now} sizes="(min-width:1320px) 1200px, 100vw" className="absolute! inset-0 bg-yellow!" align="end" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - at}% 0 0)` }}>
        <Photo lang={lang} slot={then} sizes="(min-width:1320px) 1200px, 100vw" className="h-full" />
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-white" style={{ left: `${at}%` }}>
        <span className="absolute top-1/2 left-1/2 grid size-14 -translate-1/2 place-items-center rounded-full bg-white text-blue shadow-lg">
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m8 7-5 5 5 5m8-10 5 5-5 5" /></svg>
        </span>
      </div>
      <input
        type="range" min={0} max={100} value={at} aria-label={label[lang]}
        onChange={(e) => setAt(Number(e.target.value))}
        className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
      />
    </div>
  );
}
