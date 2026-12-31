export const langs = ["en", "es"] as const;
export type Lang = (typeof langs)[number];

export const isLang = (v: string): v is Lang => langs.includes(v as Lang);

/** English lives at the root ("/services"), Spanish under "/es". */
export const href = (lang: Lang, path: string) =>
  lang === "en" ? path : path === "/" ? "/es" : `/es${path}`;

/** "/es/services" and "/en/services" both become "/services". */
export const barePath = (path: string) =>
  path.replace(/^\/(en|es)(?=\/|$)/, "") || "/";
