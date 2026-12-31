"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { copy } from "@/content/copy";
import { services } from "@/content/services";
import { href, type Lang } from "@/lib/i18n";
import { CarOnLift, FLOOR, RAISED } from "./CarOnLift";

gsap.registerPlugin(ScrollTrigger);

/** Scrolling raises the car, turns it see-through and lights up the part each service works on. */
export function LiftScene({ lang }: { lang: Lang }) {
  const t = copy[lang].lift;
  const [step, setStep] = useState(0);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const items = gsap.utils.toArray<HTMLElement>("li[data-i]", root.current);
    const mm = gsap.matchMedia(root);

    mm.add({ wide: "(min-width: 1024px)", narrow: "(max-width: 1023px)", still: "(prefers-reduced-motion: reduce)" }, (ctx) => {
      const { wide, still } = ctx.conditions as { wide: boolean; still: boolean };
      // On phones the drawing covers the top of the screen, so the reading line sits lower.
      const line = wide ? "50%" : "72%";

      items.forEach((el, i) => ScrollTrigger.create({
        trigger: el, start: `top ${line}`, end: `bottom ${line}`,
        onToggle: (self) => { if (self.isActive) setStep(i); },
      }));
      if (still) {
        gsap.set(".paint", { opacity: 0 });
        gsap.set(".car", { attr: { transform: `translate(0 ${(FLOOR + RAISED) / 2})` } });
        return;
      }

      const last = items[items.length - 1];
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: items[0], start: `top ${wide ? "24%" : "60%"}`, endTrigger: last, end: `center ${line}`, scrub: 0.9 },
      })
        // the paint clears first, then the springs relax as the wheels leave the floor
        .fromTo(".paint", { opacity: 1 }, { opacity: 0, duration: 0.07 }, 0)
        .fromTo(".wheels", { y: 0 }, { y: 7, duration: 0.04 }, 0.06)
        .fromTo(".car", { attr: { transform: `translate(0 ${FLOOR})` } }, { attr: { transform: `translate(0 ${RAISED})` }, duration: 0.92 }, 0.08)
        .fromTo(".shadow", { attr: { rx: 430 }, opacity: 1 }, { attr: { rx: 300 }, opacity: 0.35, duration: 0.92 }, 0.08);
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="bg-blue text-white">
      <div className="wrap pt-[clamp(72px,10vw,144px)]">
        <h2 data-split>{t.title}</h2>
        <p data-in className="mt-4 max-w-xl text-lg">{t.text}</p>
      </div>
      <div className="wrap grid lg:grid-cols-[1.7fr_1fr] lg:gap-12">
        <div className="sticky top-[76px] z-10 -mx-5 h-[44svh] bg-blue px-3 pt-2 lg:mr-0 lg:-ml-10 lg:h-[calc(100svh-76px)] lg:bg-transparent lg:px-0 lg:py-6">
          <CarOnLift active={services[step].id} lang={lang} label={t.diagram} y={FLOOR} xray={false} />
        </div>
        <ol className="pb-[12vh]">
          {services.map((s, i) => (
            <li key={s.id} data-i={i} className={`lift-step flex min-h-[54svh] flex-col justify-center py-8 lg:min-h-[86svh] ${i === step ? "is-on" : ""}`}>
              <h3 className="text-[clamp(1.6rem,3vw,2.4rem)]! leading-[1.1]!">{s.name[lang]}</h3>
              <p className="mt-4 max-w-md text-lg">{t.blurbs[s.id]}</p>
              <p className="mt-4 max-w-md text-white/85">{s.items.slice(0, 3).map((x) => x[lang]).join(", ")}</p>
              <Link href={`${href(lang, "/services")}#${s.id}`} className="link mt-5 self-start">{t.all}</Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
