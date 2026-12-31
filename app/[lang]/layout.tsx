import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SmoothScroll } from "@/components/SmoothScroll";
import { copy } from "@/content/copy";
import { isLang, langs } from "@/lib/i18n";
import { shop, SITE } from "@/lib/shop";
import "../globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  icons: { icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/favicon.svg", type: "image/svg+xml" }], apple: "/apple-touch-icon.png" },
};
export const viewport: Viewport = { themeColor: "#0a3f9c" };

export const generateStaticParams = () => langs.map((lang) => ({ lang }));

const business = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: shop.name,
  url: SITE,
  telephone: "+1-610-647-7757",
  image: `${SITE}/photos/shop-lift.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: shop.street,
    addressLocality: shop.city,
    addressRegion: shop.state,
    postalCode: shop.zip,
    addressCountry: "US",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "17:00",
  },
  sameAs: [shop.facebook, shop.yelp, shop.surecritic],
};

export default async function Layout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <html lang={lang} className={archivo.variable}>
      <body>
        <a href="#main" className="btn btn-yellow fixed left-4 top-4 z-[60] -translate-y-24 focus:translate-y-0">
          {copy[lang].nav.skip}
        </a>
        <SmoothScroll />
        <Header lang={lang} />
        <main id="main">{children}</main>
        <Footer lang={lang} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />
      </body>
    </html>
  );
}
