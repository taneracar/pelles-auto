import type { Metadata } from "next";
import { href, type Lang } from "./i18n";

export function pageMeta(
  lang: Lang,
  path: string,
  { title, description }: { title: string; description: string },
): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: href(lang, path),
      languages: { en: href("en", path), es: href("es", path), "x-default": href("en", path) },
    },
    openGraph: {
      title,
      description,
      url: href(lang, path),
      siteName: "Pelle's Automotive",
      locale: lang === "en" ? "en_US" : "es_US",
      type: "website",
      images: [{ url: "/photos/shop-lift.jpg", width: 2000, height: 1333 }],
    },
  };
}
