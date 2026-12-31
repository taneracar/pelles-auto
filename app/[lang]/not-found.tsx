"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { copy } from "@/content/copy";
import { href } from "@/lib/i18n";

export default function NotFound() {
  const lang = useParams().lang === "es" ? "es" : "en";
  const t = copy[lang].notFound;
  return (
    <section className="bg-blue text-white">
      <div className="wrap band">
        <h1>{t.title}</h1>
        <Link href={href(lang, "/")} className="btn btn-yellow mt-10">{t.link}</Link>
      </div>
    </section>
  );
}
