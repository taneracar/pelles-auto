"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { copy } from "@/content/copy";
import { barePath, href, type Lang } from "@/lib/i18n";
import { shop } from "@/lib/shop";
import { Logo } from "./Logo";

export function Header({ lang }: { lang: Lang }) {
  const t = copy[lang].nav;
  const path = barePath(usePathname());
  const menu = useRef<HTMLDialogElement>(null);
  const other: Lang = lang === "en" ? "es" : "en";

  useEffect(() => menu.current?.close(), [path]);

  const links = [
    { to: "/services", label: t.services },
    { to: "/our-history", label: t.history },
    { to: "/contact_us", label: t.contact },
  ];

  // A full page load, so the server sees the new choice.
  const langLink = (className: string) => (
    <a
      href={href(other, path)}
      hrefLang={other}
      lang={other}
      className={className}
      onClick={() => { document.cookie = `lang=${other};path=/;max-age=31536000;samesite=lax`; }}
    >
      {t.otherLang}
    </a>
  );

  return (
    <header className="sticky top-0 z-50 bg-blue text-white">
      <div className="wrap flex h-[76px] items-center gap-7">
        <Link href={href(lang, "/")} aria-label={t.home} className="mr-auto shrink-0">
          <Logo className="h-[44px] w-[192px] sm:h-[48px] sm:w-[210px]" />
        </Link>
        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              href={href(lang, l.to)}
              aria-current={path === l.to ? "page" : undefined}
              className="nav-link"
            >
              {l.label}
            </Link>
          ))}
          {langLink("nav-link")}
        </nav>
        <a href={shop.tel} className="hidden py-2 font-semibold tabular-nums underline-offset-4 hover:underline md:block">{shop.phone}</a>
        <Link href={href(lang, "/appointments")} className="btn btn-yellow hidden min-h-11! py-2! sm:inline-flex">{t.book}</Link>
        <button type="button" className="min-h-11 px-1 font-semibold lg:hidden" onClick={() => menu.current?.showModal()}>{t.menu}</button>
      </div>

      <dialog
        ref={menu}
        aria-label={t.menu}
        data-lenis-prevent
        className="menu m-0 h-dvh max-h-none w-full max-w-none bg-blue text-white"
      >
        <div className="wrap flex min-h-full flex-col pb-8">
          <div className="flex h-[76px] shrink-0 items-center justify-between">
            <Link href={href(lang, "/")} aria-label={t.home} onClick={() => menu.current?.close()}>
              <Logo className="h-[44px] w-[192px] sm:h-[48px] sm:w-[210px]" />
            </Link>
            <button type="button" className="min-h-11 px-1 font-semibold" onClick={() => menu.current?.close()}>{t.close}</button>
          </div>
          <nav className="my-auto grid gap-2 py-6">
            {links.map((l, i) => (
              <Link key={l.to} href={href(lang, l.to)} onClick={() => menu.current?.close()} style={{ "--i": i } as React.CSSProperties} className="menu-item py-2 text-4xl font-bold tracking-tight">{l.label}</Link>
            ))}
            {langLink("menu-item py-3 text-xl font-semibold")}
          </nav>
          <div className="grid gap-3">
            <Link href={href(lang, "/appointments")} onClick={() => menu.current?.close()} className="btn btn-yellow">{t.book}</Link>
            <a href={shop.tel} className="btn btn-line">{shop.phone}</a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
