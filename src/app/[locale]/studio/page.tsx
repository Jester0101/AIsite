import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { MediaSlot } from "@/components/media/MediaSlot";
import { Marker } from "@/components/ui";
import { pageContent } from "@/content/pages";
import { siteConfig } from "@/config/site";
import { resolveLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> { const active = resolveLocale((await params).locale); const c = pageContent[active]; return pageMetadata(active, c.studio.title, c.studio.lead, "/studio"); }
export default async function StudioPage({ params }: { params: Promise<{ locale: string }> }) {
  const active = resolveLocale((await params).locale); const content = pageContent[active];
  return <main id="main"><PageHero marker={content.studio.marker} title={content.studio.title} lead={content.studio.lead} locale={active} action={content.common.start} />
    <section className="bg-paper"><div className="mx-auto w-full max-w-[1240px] px-4 py-14 sm:px-8 md:py-20">
      <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16"><div><Marker tone="pe">A+I</Marker><p className="mt-6 max-w-[13ch] text-4xl leading-[1.02] tracking-[-0.04em] text-ink md:text-5xl" style={{ fontStretch: "88%", fontWeight: 680 }}>{content.studio.principle}</p></div><div className="grid gap-6 sm:grid-cols-2">{content.studio.people.map((person) => { const media = siteConfig.people.find((item) => item.id === person.id); return <article key={person.id}><MediaSlot title={person.name} note={content.studio.photoPending} src={media?.image ?? null} initials={person.name.slice(0, 2).toUpperCase()} /><h2 className="mt-4 text-2xl text-ink" style={{ fontStretch: "92%", fontWeight: 650 }}>{person.name}</h2><p className="mt-1 text-sm font-semibold text-pe-deep">{person.role}</p><p className="mt-3 text-sm leading-relaxed text-ink-dim">{person.body}</p></article>; })}</div></div>
      <div className="mt-14 grid gap-px overflow-hidden rounded-md border border-rule-strong bg-rule md:grid-cols-2">{content.studio.body.map((paragraph, index) => <p key={paragraph} className="bg-paper-2 p-6 text-lg leading-relaxed text-ink md:p-8"><span className="marker-quiet mr-3">0{index + 1}</span>{paragraph}</p>)}</div>
    </div></section></main>;
}
