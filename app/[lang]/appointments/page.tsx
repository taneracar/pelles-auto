import type { Metadata } from "next";
import { BookingForm } from "@/components/BookingForm";
import { copy } from "@/content/copy";
import type { Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/metadata";
import { shop } from "@/lib/shop";

export async function generateMetadata({ params }: PageProps<"/[lang]/appointments">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return pageMeta(lang, "/appointments", copy[lang].meta.appointments);
}

export default async function Appointments({ params }: PageProps<"/[lang]/appointments">) {
  const lang = (await params).lang as Lang;
  const t = copy[lang];
  return (
    <>
      <section className="bg-blue text-white">
        <div className="wrap flex flex-wrap items-end justify-between gap-8 pt-[clamp(48px,6vw,88px)] pb-12">
          <div className="max-w-2xl">
            <h1 data-split="now">{t.appointments.title}</h1>
            <p data-in="now" className="mt-5 text-xl">{t.appointments.text}</p>
          </div>
          <a href={shop.tel} data-in="now" className="btn btn-line">{shop.phone}</a>
        </div>
      </section>
      <div className="wrap py-[clamp(48px,6vw,96px)]"><BookingForm lang={lang} /></div>
    </>
  );
}
