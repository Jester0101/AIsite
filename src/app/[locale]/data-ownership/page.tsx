import type { Metadata } from "next";
import { CheckCircle, CloudCheck, Key, ShieldCheck, UserFocus } from "@phosphor-icons/react/dist/ssr";
import { PageHero } from "@/components/layout/PageHero";
import { Marker } from "@/components/ui";
import { pageContent } from "@/content/pages";
import { getDict, resolveLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> { const active = resolveLocale((await params).locale); const c = pageContent[active]; return pageMetadata(active, c.data.title, c.data.lead, "/data-ownership"); }
export default async function DataOwnershipPage({ params }: { params: Promise<{ locale: string }> }) {
  const active = resolveLocale((await params).locale); const content = pageContent[active]; const data = getDict(active).data; const icons = [Key, ShieldCheck, CloudCheck, UserFocus];
  return <main id="main"><PageHero marker={content.data.marker} title={content.data.title} lead={content.data.lead} locale={active} action={content.common.start} />
    <section className="bg-paper"><div className="mx-auto grid w-full max-w-[1240px] gap-10 px-4 py-14 sm:px-8 md:py-20 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
      <div className="relative min-h-[430px] overflow-hidden rounded-md bg-pe p-6 md:min-h-[470px] md:p-9"><ShieldCheck className="size-10 text-ink" weight="fill" /><p className="mt-10 max-w-[10ch] text-4xl leading-[0.92] tracking-[-0.05em] text-ink md:mt-16 md:text-6xl" style={{ fontStretch: "84%", fontWeight: 720 }}>{data.tagLine}</p><p className="mt-5 max-w-[32ch] text-base leading-relaxed text-ink/70 md:mt-6">{content.data.promise}</p><ul className="mt-6 grid gap-3 border-t border-ink/20 pt-5 md:mt-8">{data.controls.map((control) => <li key={control} className="flex items-start gap-3 text-sm leading-snug text-ink/75"><CheckCircle className="mt-0.5 size-[18px] shrink-0" weight="fill" aria-hidden /><span>{control}</span></li>)}</ul></div>
      <ol className="grid gap-px overflow-hidden rounded-md border border-rule-strong bg-rule sm:grid-cols-2">{data.points.map((point, index) => { const Icon = icons[index]; return <li key={point.tag} className="bg-paper-2 p-6 md:p-7"><div className="flex items-center justify-between"><Marker tone={index === 0 ? "pe" : "printed"}>{point.tag}</Marker><Icon className="size-6 text-pe-deep" weight="duotone" /></div><h2 className="mt-8 text-2xl leading-tight text-ink" style={{ fontStretch: "92%", fontWeight: 650 }}>{point.name}</h2><p className="mt-3 text-sm leading-relaxed text-ink-dim md:text-base">{point.body}</p></li>; })}</ol>
    </div></section></main>;
}
