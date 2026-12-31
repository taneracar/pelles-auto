import Link from "next/link";
import { copy } from "@/content/copy";
import { href, type Lang } from "@/lib/i18n";
import { shop } from "@/lib/shop";

export function CallToAction({ lang }: { lang: Lang }) {
  const t = copy[lang];
  return (
    <section className="bg-yellow">
      <div className="wrap flex flex-wrap items-end justify-between gap-10 py-20">
        <div className="max-w-2xl">
          <h2 data-split>{t.cta.title}</h2>
          <p data-in className="mt-4 text-lg">{t.cta.text}</p>
        </div>
        <div data-in className="flex flex-wrap gap-3">
          <Link href={href(lang, "/appointments")} className="btn bg-blue text-white hover:bg-deep">{t.nav.book}</Link>
          <a href={shop.tel} className="btn btn-line">{shop.phone}</a>
        </div>
      </div>
    </section>
  );
}
