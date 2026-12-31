import type { Metadata } from "next";
import { CallToAction } from "@/components/CallToAction";
import { CloseUp } from "@/components/CloseUp";
import { copy } from "@/content/copy";
import { services } from "@/content/services";
import type { Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return pageMeta(lang, "/services", copy[lang].meta.services);
}

export default async function Services({ params }: PageProps<"/[lang]/services">) {
  const lang = (await params).lang as Lang;
  const t = copy[lang];

  return (
    <>
      <section className="bg-blue text-white">
        <div className="wrap pt-[clamp(56px,8vw,112px)] pb-14">
          <h1 data-split="now">{t.servicesPage.title}</h1>
          <p data-in="now" className="mt-6 max-w-2xl text-xl">{t.servicesPage.text}</p>
          <nav aria-label={t.servicesPage.title} data-in="now" className="mt-10 flex flex-wrap gap-x-7 gap-y-1">
            {services.map((s) => <a key={s.id} href={`#${s.id}`} className="link py-2">{s.name[lang]}</a>)}
          </nav>
        </div>
      </section>
      <div className="wrap py-[clamp(40px,6vw,88px)]">
        {services.map((s) => (
          <section key={s.id} id={s.id} className="grid gap-9 border-b border-ink/20 py-16 last:border-0 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <CloseUp id={s.id} lang={lang} label={`${t.lift.diagram}: ${s.name[lang]}`} />
              <h2 data-split className="mt-7 text-[clamp(1.8rem,3vw,2.5rem)]!">{s.name[lang]}</h2>
              <p data-in className="mt-4 max-w-md text-soft">{t.lift.blurbs[s.id]}</p>
            </div>
            <ul data-stagger className="gap-x-10 self-start sm:columns-2">
              {s.items.map((x) => (
                <li key={x.en} className="flex break-inside-avoid gap-3 py-2.5 text-lg leading-snug">
                  <svg viewBox="0 0 24 24" className="mt-0.5 size-5 shrink-0 text-blue" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m4 12.5 5.5 5.5L20 6.5" /></svg>
                  {x[lang]}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <CallToAction lang={lang} />
    </>
  );
}
