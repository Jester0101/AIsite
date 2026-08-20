import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { PageHero } from "@/components/layout/PageHero";
import { Marker } from "@/components/ui";
import { pageContent } from "@/content/pages";
import { resolveLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { localePath, serviceSlugs, type ServiceSlug } from "@/lib/routes";

export const dynamicParams = false;
export function generateStaticParams() { return serviceSlugs.map((service) => ({ service })); }

function isService(value: string): value is ServiceSlug { return (serviceSlugs as readonly string[]).includes(value); }

export async function generateMetadata({ params }: { params: Promise<{ locale: string; service: string }> }): Promise<Metadata> {
  const { locale, service } = await params; const active = resolveLocale(locale); if (!isService(service)) return {};
  const item = pageContent[active].services.items.find((entry) => entry.slug === service); if (!item) return {};
  return pageMetadata(active, item.title, item.summary, `/services/${service}`);
}
export default async function ServicePage({ params }: { params: Promise<{ locale: string; service: string }> }) {
  const { locale, service } = await params; const active = resolveLocale(locale); if (!isService(service)) notFound();
  const content = pageContent[active]; const item = content.services.items.find((entry) => entry.slug === service); if (!item) notFound();
  const sections = [
    [content.common.situations, item.situations], [content.common.whatWeTouch, item.touches], [content.common.whatWeBuild, item.builds], [content.common.deliverables, item.deliverables],
  ] as const;
  return (
    <main id="main">
      <PageHero marker={item.marker} title={item.headline} lead={item.summary} locale={active} action={content.common.start} />
      <section className="bg-paper"><div className="mx-auto w-full max-w-[1240px] px-4 py-14 sm:px-8 md:py-20">
        <div className="mb-12 grid gap-8 border-b border-rule pb-10 lg:grid-cols-[0.72fr_1.28fr]"><div><Marker>{item.label}</Marker><h2 className="mt-5 max-w-[15ch] text-4xl leading-[1.02] tracking-[-0.035em] text-ink md:text-5xl" style={{ fontStretch: "88%", fontWeight: 650 }}>{item.title}</h2></div><div className="rounded-md bg-pe p-6 md:p-8"><span className="marker-quiet">{content.common.outcome}</span><p className="mt-8 max-w-[30ch] text-2xl leading-tight text-ink md:text-3xl" style={{ fontStretch: "90%", fontWeight: 650 }}>{item.outcome}</p></div></div>
        <div className="grid gap-px overflow-hidden rounded-md border border-rule-strong bg-rule md:grid-cols-2">
          {sections.map(([title, values], index) => <section key={title} className="bg-paper-2 p-6 md:p-8"><Marker tone={index === 0 ? "pe" : "printed"}>{String(index + 1).padStart(2, "0")}</Marker><h3 className="mt-6 text-2xl text-ink" style={{ fontStretch: "92%", fontWeight: 650 }}>{title}</h3><ul className="mt-5 grid gap-3">{values.map((value) => <li key={value} className="flex gap-3 border-t border-rule pt-3 text-sm leading-relaxed text-ink-dim"><CheckCircle className="mt-0.5 size-[17px] shrink-0 text-pe-deep" weight="fill" />{value}</li>)}</ul></section>)}
        </div>
        <div className="mt-12 flex flex-col gap-5 rounded-md bg-ink p-6 text-paper md:flex-row md:items-center md:justify-between md:p-8"><p className="max-w-[34ch] text-2xl leading-tight" style={{ fontStretch: "90%", fontWeight: 650 }}>{content.process.closing}</p><div className="flex flex-wrap gap-3"><Link href={localePath(active, "/process")} className="group inline-flex items-center gap-2 rounded-sm border border-paper/25 px-5 py-3 text-sm font-semibold text-paper no-underline hover:bg-paper hover:text-ink">{content.common.explore}<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" weight="bold" /></Link><Link href={localePath(active, "/contact")} className="group inline-flex items-center gap-2 rounded-sm bg-pe px-5 py-3 text-sm font-semibold text-ink no-underline">{content.common.start}<ArrowRight className="size-4" weight="bold" /></Link></div></div>
      </div></section>
    </main>
  );
}
