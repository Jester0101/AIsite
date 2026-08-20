import Link from "next/link";
import { ArrowDownRight, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Marker } from "@/components/ui";
import type { Locale } from "@/lib/i18n";
import { localePath } from "@/lib/routes";

export function PageHero({
  marker,
  title,
  lead,
  locale,
  action,
  actionHref = "/contact",
}: {
  marker: string;
  title: string;
  lead: string;
  locale: Locale;
  action?: string;
  actionHref?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-rule bg-paper-2">
      <div aria-hidden className="sheet absolute inset-0 opacity-55" />
      <div className="relative mx-auto grid min-h-[440px] w-full max-w-[1240px] items-end gap-10 px-4 py-16 sm:px-8 md:min-h-[520px] md:py-20 lg:grid-cols-[minmax(0,1.25fr)_minmax(18rem,0.55fr)]">
        <div className="hero-enter">
          <Marker tone="pe">{marker}</Marker>
          <h1 className="mt-7 max-w-[18ch] text-balance text-[clamp(3rem,7vw,6.3rem)] leading-[0.91] tracking-[-0.055em] text-ink" style={{ fontStretch: "84%", fontWeight: 710 }}>
            {title}
          </h1>
        </div>
        <div className="hero-enter border-l border-rule-strong pl-5 md:pl-7" style={{ animationDelay: "120ms" }}>
          <ArrowDownRight className="size-7 text-pe-deep" weight="bold" />
          <p className="mt-6 max-w-[38ch] text-lg leading-relaxed text-ink-dim">{lead}</p>
          {action ? (
            <Link href={localePath(locale, actionHref)} className="group mt-7 inline-flex items-center gap-2 text-base font-semibold text-ink no-underline hover:text-pe-deep">
              {action}
              <ArrowRight className="size-[18px] transition-transform duration-200 group-hover:translate-x-1" weight="bold" />
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
