import Link from "next/link";
import { ArrowUpRight, List } from "@phosphor-icons/react/dist/ssr";
import type { PagesContent } from "@/content/pages";
import type { Locale } from "@/lib/i18n";
import { localePath } from "@/lib/routes";
import { siteConfig } from "@/config/site";
import { LocaleSwitch } from "@/components/layout/LocaleSwitch";

const links = [
  ["services", "/services"],
  ["process", "/process"],
  ["questions", "/questions"],
  ["data", "/data-ownership"],
  ["studio", "/studio"],
] as const;

export function SiteHeader({ content, locale }: { content: PagesContent; locale: Locale }) {
  return (
    <header className="chrome-material sticky top-0 z-50 border-b border-rule bg-paper/92 backdrop-blur-xl">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-10 focus:rounded-sm focus:bg-pe focus:px-3 focus:py-2 focus:text-sm focus:text-ink">{content.nav.skip}</a>
      <div className="mx-auto flex h-[68px] w-full max-w-[1240px] items-center gap-4 px-4 sm:px-8">
        <Link href={localePath(locale)} className="group flex shrink-0 items-center gap-2.5 no-underline">
          <span className="marker marker-pe transition-transform duration-200 group-hover:-rotate-2">{siteConfig.brand.short}</span>
          <span className="hidden text-[12px] uppercase tracking-[0.13em] text-ink xl:inline" style={{ fontStretch: "88%", fontWeight: 600 }}>{locale === "fr" ? "Studio technique" : "Technical studio"}</span>
        </Link>
        <nav aria-label={content.nav.menu} className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-4 xl:gap-6">
            {links.map(([key, href]) => <li key={key}><Link href={localePath(locale, href)} className="whitespace-nowrap text-[13px] text-ink-dim no-underline transition-colors hover:text-ink xl:text-sm">{content.nav[key]}</Link></li>)}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-3 lg:ml-2">
          <LocaleSwitch locale={locale} />
          <Link href={localePath(locale, "/contact")} className="press group hidden items-center gap-2 rounded-sm bg-ink px-4 py-2.5 text-sm font-semibold text-paper no-underline hover:bg-pe hover:text-ink sm:inline-flex">
            {content.nav.contact}<ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" weight="bold" />
          </Link>
          <details className="group relative lg:hidden">
            <summary className="press flex size-[44px] cursor-pointer list-none items-center justify-center gap-2 rounded-sm border border-rule-strong text-sm font-semibold text-ink marker:hidden sm:w-auto sm:px-3">
              <List className="size-5" weight="bold" /><span className="hidden sm:inline">{content.nav.menu}</span>
            </summary>
            <nav aria-label={content.nav.menu} className="menu-panel absolute right-0 top-[calc(100%+10px)] w-[min(20rem,calc(100vw-2rem))] rounded-md border border-rule-strong bg-paper p-2 shadow-[0_20px_60px_oklch(19%_0.018_145/0.16)]">
              <ul>
                {[...links, ["work", "/work"] as const].map(([key, href]) => <li key={key}><Link href={localePath(locale, href)} className="block rounded-sm px-4 py-3 text-base text-ink no-underline hover:bg-paper-2">{content.nav[key]}</Link></li>)}
                <li className="mt-2 border-t border-rule pt-2"><Link href={localePath(locale, "/contact")} className="flex items-center justify-between rounded-sm bg-pe px-4 py-3 text-base font-semibold text-ink no-underline">{content.nav.contact}<ArrowUpRight className="size-4" weight="bold" /></Link></li>
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
