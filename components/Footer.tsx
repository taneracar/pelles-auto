import Link from "next/link";
import { copy } from "@/content/copy";
import { href, type Lang } from "@/lib/i18n";
import { shop } from "@/lib/shop";
import { FooterMark } from "./FooterMark";

export function Footer({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const pages = [
    ["/services", t.nav.services],
    ["/our-history", t.nav.history],
    ["/appointments", t.nav.book],
    ["/contact_us", t.nav.contact],
  ];
  return (
    <footer className="overflow-clip bg-deep text-white">
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <h2 className="text-[1.35rem]!">{t.footer.visit}</h2>
          <address className="mt-4 not-italic">
            {shop.street}<br />{shop.city}, {shop.state} {shop.zip}
          </address>
          <p className="mt-3">{t.status.hours}<br />{t.contact.weekend}</p>
          <a href={shop.tel} className="mt-5 inline-block text-3xl font-bold tracking-tight tabular-nums">{shop.phone}</a>
        </div>
        <nav aria-label={t.footer.pages}>
          <h2 className="text-[1.35rem]!">{t.footer.pages}</h2>
          <ul className="mt-3">
            {pages.map(([to, label]) => (
              <li key={to}><Link href={href(lang, to)} className="inline-block py-1.5 underline-offset-4 hover:underline">{label}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-[1.35rem]!">{t.footer.follow}</h2>
          <ul className="mt-3">
            {[["Facebook", shop.facebook], ["Yelp", shop.yelp], ["SureCritic", shop.surecritic]].map(([label, url]) => (
              <li key={label}><a href={url} target="_blank" rel="noopener" className="inline-block py-1.5 underline-offset-4 hover:underline">{label}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <FooterMark />
      <p className="wrap pb-10 text-[15px] text-white/75">© {new Date().getFullYear()} {shop.name}. {t.footer.rights}</p>
    </footer>
  );
}
