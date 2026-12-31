import type { Metadata } from "next";
import { CallToAction } from "@/components/CallToAction";
import { Compare } from "@/components/Compare";
import { Fill, Photo } from "@/components/Fill";
import { copy } from "@/content/copy";
import { history as h, historyReady } from "@/content/history";
import type { Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/our-history">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return {
    ...pageMeta(lang, "/our-history", copy[lang].meta.history),
    ...(historyReady ? {} : { robots: { index: false } }),
  };
}

export default async function OurHistory({ params }: PageProps<"/[lang]/our-history">) {
  const lang = (await params).lang as Lang;

  return (
    <>
      <section className="bg-blue text-white">
        <div className="wrap grid items-end gap-8 pt-[clamp(56px,8vw,112px)] pb-14 lg:grid-cols-2">
          <h1 data-split="now">{h.title[lang]}</h1>
          <p data-in="now" className="max-w-lg text-xl"><Fill lang={lang} text={h.lead} /></p>
        </div>
        <Photo lang={lang} slot={h.cover} sizes="100vw" preload open="now" className="h-[clamp(320px,64svh,720px)]" />
      </section>

      <section className="band">
        <div className="wrap grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <h2 data-split>{h.founder.title[lang]}</h2>
            <div data-stagger className="mt-8 grid max-w-xl gap-6 text-lg">
              {h.founder.paragraphs.map((p, i) => <p key={i}><Fill lang={lang} text={p} /></p>)}
            </div>
            <blockquote data-in className="mt-12 max-w-xl border-t-4 border-yellow pt-6 text-2xl leading-snug font-semibold">
              <Fill lang={lang} text={h.founder.quote} />
            </blockquote>
          </div>
          <Photo lang={lang} slot={h.founder.photo} sizes="(min-width:1024px) 45vw, 100vw" open="scroll" className="aspect-[4/5] self-start" />
        </div>
      </section>

      <section className="band bg-deep text-white">
        <div className="wrap">
          <h2 data-split>{h.timelineTitle[lang]}</h2>
          <ol className="mt-16">
            {h.timeline.map((e, i) => (
              <li key={i} className="relative grid gap-6 py-12 lg:grid-cols-[1fr_1fr_1.2fr] lg:gap-12">
                <span data-draw className="absolute inset-x-0 top-0 h-0.5 bg-white/50" aria-hidden />
                <p data-in className="text-[clamp(3.2rem,8vw,6.5rem)] leading-none font-bold tracking-tighter text-yellow tabular-nums lg:sticky lg:top-28 lg:self-start">
                  {e.year ?? <span className="opacity-60">{lang === "en" ? "Year" : "Año"}</span>}
                </p>
                <div className="lg:sticky lg:top-32 lg:self-start">
                  <h3 className="text-2xl!">{e.title[lang]}</h3>
                  <p className="mt-3 max-w-sm"><Fill lang={lang} text={e.text} /></p>
                </div>
                <Photo lang={lang} slot={e.photo} sizes="(min-width:1024px) 38vw, 100vw" open="scroll" className="aspect-[4/3]" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 data-split>{h.compare.title[lang]}</h2>
          <p className="mt-4 mb-10 text-lg text-soft">{h.compare.text[lang]}</p>
          <Compare lang={lang} />
        </div>
      </section>

      <section className="band bg-sky">
        <div className="wrap">
          <h2 data-split>{h.teamTitle[lang]}</h2>
          <ul data-stagger className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
            {h.team.map((m, i) => (
              <li key={i}>
                <Photo
                  lang={lang}
                  slot={{ src: m.src, alt: { en: m.name ?? "", es: m.name ?? "" }, need: h.teamPhoto }}
                  sizes="(min-width:1024px) 23vw, 48vw"
                  className="aspect-[4/5] bg-white!"
                />
                <h3 className="mt-4">{m.name ?? <span className="todo">{h.nameNeeded[lang]}</span>}</h3>
                <p className="mt-1"><Fill lang={lang} text={m.role} /></p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CallToAction lang={lang} />
    </>
  );
}
