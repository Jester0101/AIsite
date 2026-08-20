import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import type { Dict } from "@/content/en";
import type { PagesContent } from "@/content/pages";
import type { Locale } from "@/lib/i18n";
import { localePath } from "@/lib/routes";
import { siteConfig } from "@/config/site";
import { LocaleSwitch } from "@/components/layout/LocaleSwitch";
import { Marker } from "@/components/ui";

export function SiteFooter({ dict, content, locale }: { dict: Dict; content: PagesContent; locale: Locale }) {
  const nav = [[content.nav.services, "/services"], [content.nav.process, "/process"], [content.nav.questions, "/questions"], [content.nav.data, "/data-ownership"], [content.nav.studio, "/studio"], [content.nav.work, "/work"]] as const;
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto w-full max-w-[1240px] px-4 py-12 sm:px-8 md:py-16">
        <div className="grid gap-10 border-b border-paper/15 pb-10 md:grid-cols-[1fr_auto] md:items-end">
          <div><Marker tone="pe">{siteConfig.brand.short}</Marker><p className="mt-5 max-w-[13ch] text-4xl leading-[0.98] tracking-[-0.04em] text-paper" style={{ fontStretch: "86%", fontWeight: 680 }}>{content.nav.contact}</p></div>
          <a href={`mailto:${siteConfig.contact}`} className="group inline-flex items-center gap-2 text-xl text-pe no-underline transition-colors hover:text-paper md:text-2xl">{siteConfig.contact}<ArrowUpRight className="size-[22px] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" weight="bold" /></a>
        </div>
        <div className="grid gap-10 border-b border-paper/15 py-9 md:grid-cols-[1fr_1.2fr]">
          <dl className="grid gap-6 sm:grid-cols-2">{dict.footer.fields.map((field) => <div key={field.label}><dt className="marker-quiet text-paper/45">{field.label}</dt><dd className="mt-3 max-w-[24ch] text-sm leading-snug text-paper/75">{field.value}</dd></div>)}</dl>
          <nav aria-label={content.nav.menu}><ul className="grid grid-cols-2 gap-x-8 gap-y-3">{nav.map(([label, href]) => <li key={href}><Link href={localePath(locale, href)} className="text-sm text-paper/70 no-underline transition-colors hover:text-paper">{label}</Link></li>)}</ul></nav>
        </div>
        <div className="mt-8 flex flex-col gap-4 text-sm text-paper/55 md:flex-row md:items-center"><p>{dict.footer.rights}</p><div className="md:ml-auto"><LocaleSwitch locale={locale} inverted /></div><p>{dict.footer.legalPending}</p></div>
      </div>
    </footer>
  );
}
