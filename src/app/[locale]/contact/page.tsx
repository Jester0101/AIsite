import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { AuditForm } from "@/components/AuditForm";
import { pageContent } from "@/content/pages";
import { getDict, resolveLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> { const active = resolveLocale((await params).locale); const c = pageContent[active]; return pageMetadata(active, c.contact.title, c.contact.lead, "/contact"); }
export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const active = resolveLocale((await params).locale); const content = pageContent[active]; const dict = getDict(active);
  return <main id="main"><PageHero marker={content.contact.marker} title={content.contact.title} lead={content.contact.lead} locale={active} /><AuditForm audit={dict.audit} locale={dict.locale} contact={dict.footer.contact} /></main>;
}
