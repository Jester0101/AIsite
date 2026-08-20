import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { MediaSlot } from "@/components/media/MediaSlot";
import { Marker } from "@/components/ui";
import { pageContent } from "@/content/pages";
import { resolveLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> { const active = resolveLocale((await params).locale); const c = pageContent[active]; return pageMetadata(active, c.work.title, c.work.lead, "/work"); }
export default async function WorkPage({ params }: { params: Promise<{ locale: string }> }) {
  const active = resolveLocale((await params).locale); const content = pageContent[active];
  return <main id="main"><PageHero marker={content.work.marker} title={content.work.title} lead={content.work.lead} locale={active} action={content.common.start} />
    <section className="bg-paper"><div className="mx-auto w-full max-w-[1240px] px-4 py-14 sm:px-8 md:py-20"><div className="grid gap-8 rounded-md bg-ink p-6 text-paper md:grid-cols-[0.7fr_1.3fr] md:p-9"><Marker tone="pe">{active === "fr" ? "Preuves" : "Evidence"}</Marker><div><h2 className="text-3xl leading-tight" style={{ fontStretch: "90%", fontWeight: 650 }}>{content.work.noteTitle}</h2><p className="mt-4 max-w-[54ch] text-base leading-relaxed text-paper/65">{content.work.noteBody}</p></div></div>
      <div className="mt-10 grid gap-8 lg:grid-cols-3">{content.work.slots.map((slot) => <article key={slot.label}><MediaSlot title={slot.title} note={slot.body} /><p className="marker-quiet mt-4">{slot.label}</p></article>)}</div></div></section></main>;
}
