import type { Metadata } from "next";
import Link from "next/link";
import { CallToAction } from "@/components/CallToAction";
import { Fill, Photo } from "@/components/Fill";
import { LiftScene } from "@/components/LiftScene";
import { Reviews } from "@/components/Reviews";
import { ShopStatus } from "@/components/ShopStatus";
import { copy } from "@/content/copy";
import { history } from "@/content/history";
import { href, type Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/metadata";
import { shop } from "@/lib/shop";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return pageMeta(lang, "/", copy[lang].meta.home);
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const lang = (await params).lang as Lang;
  const t = copy[lang];

  return (
    <>
      <section className="flex flex-col bg-blue text-white lg:min-h-[calc(100svh-76px)]">
        <div className="grid flex-1 lg:grid-cols-2">
          <div className="flex flex-col justify-center px-[clamp(20px,4.5vw,64px)] py-14 lg:py-16 min-[1320px]:pl-[calc((100vw-1320px)/2+64px)]">
            <h1 data-split="now">{t.hero.title}</h1>
            <p data-in="now" className="mt-6 max-w-lg text-xl leading-normal">{t.hero.text}</p>
            <div data-in="now" className="mt-9 flex flex-wrap gap-3">
              <Link href={href(lang, "/appointments")} className="btn btn-yellow">{t.nav.book}</Link>
              <a href={shop.tel} className="btn btn-line">{t.hero.call}</a>
            </div>
          </div>
          <Photo
            lang={lang}
            slot={{ src: "/photos/shop-lift.jpg", alt: { en: copy.en.hero.photoAlt, es: copy.es.hero.photoAlt }, need: { en: copy.en.hero.photo, es: copy.es.hero.photo } }}
            sizes="(min-width:1024px) 50vw, 100vw"
            preload
            open="now"
            className="min-h-[46svh]"
          />
        </div>
        <div className="bg-yellow text-ink">
          <div className="wrap grid gap-x-10 gap-y-5 py-6 sm:grid-cols-2 lg:grid-cols-3">
            <ShopStatus lang={lang} />
            <p><b>{shop.street}, {shop.city}</b><br /><a href={shop.directions} target="_blank" rel="noopener" className="link font-normal!">{t.status.directions}</a></p>
            <p className="lg:text-right"><a href={shop.tel} className="text-3xl font-bold tracking-tight tabular-nums">{shop.phone}</a></p>
          </div>
        </div>
      </section>

      <LiftScene lang={lang} />

      <section className="band">
        <div className="wrap">
          <h2 data-split>{t.visit.title}</h2>
          <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-0">
            {t.visit.steps.map((s) => (
              <li key={s.title} className="relative pt-8 md:pr-12">
                <span data-draw className="absolute inset-x-0 top-0 h-1 bg-blue" aria-hidden />
                <span className="absolute -top-[9px] left-0 size-[22px] rounded-full border-4 border-blue bg-yellow" aria-hidden />
                <h3>{s.title}</h3>
                <p className="mt-3 text-soft">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="grid lg:grid-cols-2">
        <Photo lang={lang} slot={history.founder.photo} sizes="(min-width:1024px) 50vw, 100vw" open="scroll" className="min-h-[62svh]" />
        <div className="flex flex-col justify-center bg-deep px-[clamp(20px,5vw,88px)] py-20 text-white">
          <h2 data-split>{t.teaser.title}</h2>
          <p data-in className="mt-6 max-w-lg text-lg"><Fill lang={lang} text={history.teaser} /></p>
          <Link href={href(lang, "/our-history")} className="link mt-8 self-start">{t.teaser.link}</Link>
        </div>
      </section>

      <Reviews lang={lang} />

      <section className="band">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.7fr]">
          <h2 data-split>{t.know.title}</h2>
          <dl data-stagger>
            {t.know.items.map((k) => (
              <div key={k.title} className="grid gap-2 border-t border-ink/20 py-7 last:border-b sm:grid-cols-[1fr_1.6fr] sm:gap-8">
                <dt className="text-xl font-bold">{k.title}</dt>
                <dd className="text-soft">{k.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CallToAction lang={lang} />
    </>
  );
}
