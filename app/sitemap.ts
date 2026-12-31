import type { MetadataRoute } from "next";
import { historyReady } from "@/content/history";
import { href, langs } from "@/lib/i18n";
import { SITE } from "@/lib/shop";

const paths = ["/", "/services", "/appointments", "/contact_us", ...(historyReady ? ["/our-history"] : [])];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    langs.map((lang) => ({
      url: SITE + href(lang, path),
      alternates: { languages: { en: SITE + href("en", path), es: SITE + href("es", path) } },
    })),
  );
}
