import type { Metadata } from "next";
import { Archivo, Azeret_Mono } from "next/font/google";
import "../globals.css";
import { getDict, locales, resolveLocale } from "@/lib/i18n";
import { pageContent } from "@/content/pages";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const azeret = Azeret_Mono({
  subsets: ["latin"],
  variable: "--font-azeret",
  display: "swap",
});

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDict(resolveLocale(locale));
  return {
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      languages: {
        en: "/en",
        fr: "/fr",
      },
    },
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      locale: locale === "fr" ? "fr_LU" : "en_GB",
      type: "website",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const active = resolveLocale(locale);

  return (
    <html
      lang={active}
      className={`${archivo.variable} ${azeret.variable}`}
      data-scroll-behavior="smooth"
    >
      <body className="antialiased">
        <SiteHeader content={pageContent[active]} locale={active} />
        {children}
        <SiteFooter dict={getDict(active)} content={pageContent[active]} locale={active} />
      </body>
    </html>
  );
}
