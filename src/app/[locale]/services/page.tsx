import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ServicesGrid } from "@/components/services/ServicesGrid";
import { pageContent } from "@/content/pages";
import { resolveLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const active = resolveLocale((await params).locale); const content = pageContent[active];
  return pageMetadata(active, content.services.title, content.services.lead, "/services");
}
export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const active = resolveLocale((await params).locale); const content = pageContent[active];
  return <main id="main"><PageHero marker={content.services.marker} title={content.services.title} lead={content.services.lead} locale={active} action={content.common.start} /><section className="bg-paper"><div className="mx-auto w-full max-w-[1240px] px-4 py-14 sm:px-8 md:py-20"><ServicesGrid items={content.services.items} locale={active} labels={content.common} /></div></section></main>;
}
