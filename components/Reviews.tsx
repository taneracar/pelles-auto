"use client";

import { useRef } from "react";
import { copy } from "@/content/copy";
import { reviews, score } from "@/content/reviews";
import type { Lang } from "@/lib/i18n";
import { shop } from "@/lib/shop";

export function Reviews({ lang }: { lang: Lang }) {
  const t = copy[lang].reviews;
  const number = (n: number, digits = 0) => n.toLocaleString("en-US", { minimumFractionDigits: digits });
  const checked = new Date(score.checked).toLocaleDateString(lang === "es" ? "es-US" : "en-US", { month: "long", year: "numeric", timeZone: "UTC" });
  const rail = useRef<HTMLUListElement>(null);
  const move = (dir: number) => {
    const el = rail.current;
    if (el) el.scrollBy({ left: dir * (el.firstElementChild?.clientWidth ?? 400), behavior: "smooth" });
  };

  return (
    <section id="reviews" className="band overflow-clip bg-sky">
      <div className="wrap flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 data-split>{t.title}</h2>
          <a href={shop.surecritic} target="_blank" rel="noopener" data-in className="group mt-8 flex items-center gap-5">
            <span className="text-6xl font-extrabold tracking-tight text-blue tabular-nums">{number(score.average, 1)}</span>
            <span>
              <span className="flex gap-1 text-blue" aria-hidden>
                {[1, 2, 3, 4, 5].map((n) => (
                  <svg key={n} viewBox="0 0 24 24" className={`size-6 ${n > Math.round(score.average) ? "opacity-25" : ""}`} fill="currentColor"><path d="M12 1.8l3.1 6.6 7.200.9-5.300 5 1.400 7.200L12 17.900l-6.400 3.600L7 14.300l-5.300-5 7.200-.9z" /></svg>
                ))}
              </span>
              <span className="sr-only">{t.outOf}. </span>
              <b className="mt-1.5 block underline decoration-blue/30 decoration-2 underline-offset-4 transition-colors group-hover:decoration-blue">{number(score.count)} {t.count}</b>
              <span className="block text-sm">{t.asOf} {checked}</span>
            </span>
          </a>
        </div>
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
