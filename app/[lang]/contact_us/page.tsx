import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { ShopStatus } from "@/components/ShopStatus";
import { copy } from "@/content/copy";
import type { Lang } from "@/lib/i18n";
import { pageMeta } from "@/lib/metadata";
import { shop } from "@/lib/shop";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact_us">): Promise<Metadata> {
  const lang = (await params).lang as Lang;
  return pageMeta(lang, "/contact_us", copy[lang].meta.contact);
}

export default async function Contact({ params }: PageProps<"/[lang]/contact_us">) {
  const lang = (await params).lang as Lang;
  const t = copy[lang];
  return (
    <>
      <section className="bg-blue text-white">
        <div className="wrap grid gap-12 pt-[clamp(48px,6vw,88px)] pb-14 lg:grid-cols-[1.3fr_1fr_1fr] lg:items-end">
          <div>
            <h1 data-split="now">{t.contact.title}</h1>
            <p data-in="now" className="mt-5 text-xl">{t.contact.text}</p>
            <a href={shop.tel} data-in="now" className="mt-6 inline-block text-4xl font-bold tracking-tight text-yellow tabular-nums">{shop.phone}</a>
          </div>
          <div data-in="now">
            <h2 className="mb-2 text-[1.35rem]!">{t.contact.address}</h2>
            <address className="not-italic">{shop.street}<br />{shop.city}, {shop.state} {shop.zip}</address>
            <a href={shop.directions} target="_blank" rel="noopener" className="link mt-3 inline-block">{t.status.directions}</a>
          </div>
          <div data-in="now">
            <h2 className="mb-2 text-[1.35rem]!">{t.contact.hours}</h2>
            <ShopStatus lang={lang} />
            <p>{t.contact.weekend}</p>
          </div>
        </div>
      </section>
      <div className="grid lg:grid-cols-2">
        <div className="px-[clamp(20px,4.5vw,64px)] py-[clamp(48px,6vw,96px)] min-[1320px]:pl-[calc((100vw-1320px)/2+64px)]"><ContactForm lang={lang} /></div>
        <iframe src={shop.mapEmbed} title={t.contact.map} loading="lazy" allowFullScreen className="h-[420px] w-full border-0 lg:h-full" />
      </div>
    </>
  );
}
