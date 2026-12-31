"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { copy } from "@/content/copy";
import { services } from "@/content/services";
import { href, type Lang } from "@/lib/i18n";
import { CarOnLift } from "./CarOnLift";

/** Scrolling through the services raises the car and lights up the matching parts. */
export function LiftScene({ lang }: { lang: Lang }) {
  const t = copy[lang].lift;
  const [step, setStep] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setStep(Number((e.target as HTMLElement).dataset.i));
      },
      // On phones the drawing covers the top of the screen, so the reading line sits lower.
      { rootMargin: matchMedia("(min-width: 1024px)").matches ? "-50% 0px -49% 0px" : "-68% 0px -31% 0px" },
    );
    for (const el of list.current?.children ?? []) seen.observe(el);
    return () => seen.disconnect();
  }, []);

  return (
    <section className="bg-blue text-white">
      <div className="wrap pt-[clamp(72px,10vw,144px)]">
        <h2>{t.title}</h2>
        <p className="mt-4 max-w-xl text-lg">{t.text}</p>
      </div>
      <div className="wrap grid lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div className="sticky top-[76px] z-10 -mx-5 h-[42svh] bg-blue px-5 py-3 lg:mx-0 lg:h-[calc(100svh-76px)] lg:bg-transparent lg:px-0 lg:py-12">
          <CarOnLift active={services[step].id} step={step} label={t.diagram} />
        </div>
        <ol ref={list} className="pb-[12vh]">
          {services.map((s, i) => (
            <li key={s.id} data-i={i} className={`flex min-h-[54svh] flex-col justify-center py-8 transition-opacity duration-500 lg:min-h-[78svh] ${i === step ? "" : "lg:opacity-55"}`}>
              <h3 className="text-[clamp(1.6rem,3vw,2.4rem)]! leading-[1.1]!">{s.name[lang]}</h3>
              <p className="mt-4 max-w-md text-lg">{t.blurbs[s.id]}</p>
              <p className="mt-4 max-w-md text-white/85">
                {s.items.slice(0, 3).map((x) => x[lang]).join(", ")}
              </p>
              <Link href={`${href(lang, "/services")}#${s.id}`} className="link mt-5 self-start">
                {t.all}
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
