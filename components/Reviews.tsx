"use client";

import { useRef } from "react";
import { copy } from "@/content/copy";
import { reviews } from "@/content/reviews";
import type { Lang } from "@/lib/i18n";
import { shop } from "@/lib/shop";

export function Reviews({ lang }: { lang: Lang }) {
  const t = copy[lang].reviews;
  const rail = useRef<HTMLUListElement>(null);
  const move = (dir: number) => {
    const el = rail.current;
    if (el) el.scrollBy({ left: dir * (el.firstElementChild?.clientWidth ?? 400), behavior: "smooth" });
  };

  return (
    <section id="reviews" className="band overflow-clip bg-sky">
      <div className="wrap flex flex-wrap items-end justify-between gap-6">
        <h2 data-split>{t.title}</h2>
        <div className="flex gap-3">
          {([[-1, t.prev, "M19 12H5m6-6-6 6 6 6"], [1, t.next, "M5 12h14m-6-6 6 6-6 6"]] as const).map(([dir, label, d]) => (
            <button key={dir} type="button" aria-label={label} onClick={() => move(dir)} className="grid size-13 place-items-center rounded-md bg-blue text-white transition-colors hover:bg-deep">
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
            </button>
          ))}
        </div>
      </div>
      <div className="wrap mt-12">
        <ul ref={rail} data-stagger tabIndex={0} aria-label={t.title} className="rail -mr-[50vw] pr-[50vw]">
          {reviews.map((r) => (
            <li key={r.name} className="flex flex-col justify-between gap-8 border-l-2 border-blue/25 pr-10 pl-6">
              <blockquote className="text-xl leading-snug">{r.text[lang]}</blockquote>
              <p><b>{r.name}</b><br />{[r.car, r.place].filter(Boolean).join(", ")}</p>
            </li>
          ))}
        </ul>
        <a href={shop.surecritic} target="_blank" rel="noopener" className="link mt-12 inline-block text-blue">{t.more}</a>
      </div>
    </section>
  );
}
