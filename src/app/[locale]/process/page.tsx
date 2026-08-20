import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ProcessRail } from "@/components/process/ProcessRail";
import { Engagement } from "@/components/sections";
import { pageContent } from "@/content/pages";
import { getDict, resolveLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> { const active = resolveLocale((await params).locale); const c = pageContent[active]; return pageMetadata(active, c.process.title, c.process.lead, "/process"); }
export default async function ProcessPage({ params }: { params: Promise<{ locale: string }> }) {
  const active = resolveLocale((await params).locale); const content = pageContent[active]; const dict = getDict(active);
  return <main id="main"><PageHero marker={content.process.marker} title={content.process.title} lead={content.process.lead} locale={active} action={content.common.explore} actionHref="/process#process-rail" /><section className="bg-paper-2"><div className="mx-auto w-full max-w-[1240px] px-4 py-14 sm:px-8 md:py-20"><ProcessRail process={content.process} labels={content.common} /><p className="mx-auto mt-14 max-w-[48ch] text-center text-xl leading-relaxed text-ink md:mt-20 md:text-2xl">{content.process.closing}</p></div></section><Engagement dict={dict} /></main>;
}
