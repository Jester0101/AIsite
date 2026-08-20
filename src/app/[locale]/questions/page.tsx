import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { BusinessDiagnostic } from "@/components/diagnostic/BusinessDiagnostic";
import { Faq } from "@/components/sections";
import { getDict, resolveLocale } from "@/lib/i18n";
import { pageContent } from "@/content/pages";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> { const active = resolveLocale((await params).locale); const c = pageContent[active]; return pageMetadata(active, c.questions.title, c.questions.lead, "/questions"); }
export default async function QuestionsPage({ params }: { params: Promise<{ locale: string }> }) {
  const active = resolveLocale((await params).locale); const content = pageContent[active];
  return <main id="main"><PageHero marker={content.questions.marker} title={content.questions.title} lead={content.questions.lead} locale={active} /><section className="border-b border-rule bg-paper-2"><div className="mx-auto w-full max-w-[1240px] px-4 py-14 sm:px-8 md:py-20"><BusinessDiagnostic content={content.questions} labels={content.common} services={content.services.items} locale={active} /></div></section><Faq dict={getDict(active)} /></main>;
}
