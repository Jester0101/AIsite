import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import type { Dict } from "@/content/en";
import type { Locale } from "@/lib/i18n";
import { localePath } from "@/lib/routes";
import { PatchField } from "./PatchField";
import { Marker } from "./ui";

export function Hero({ dict, locale }: { dict: Dict; locale: Locale }) {
  const { hero } = dict;

  return (
    <section className="relative overflow-hidden border-b border-rule bg-paper">
      <div aria-hidden className="sheet pointer-events-none absolute inset-0 opacity-60" />
      <div aria-hidden className="pointer-events-none absolute -right-32 top-12 size-[34rem] rounded-full bg-pe-2 blur-3xl" />

      <div className="relative mx-auto flex min-h-[calc(100dvh-68px)] w-full max-w-[1240px] flex-col justify-center px-4 py-8 sm:px-8 lg:py-10">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(34rem,1.18fr)] lg:gap-12">
          <div className="hero-enter" style={{ animationDelay: "70ms" }}>
            <h1
              className="max-w-[15ch] text-balance text-[3rem] leading-[0.92] tracking-[-0.055em] text-ink sm:text-[3.35rem] lg:text-[3.45rem]"
              style={{ fontStretch: "84%", fontWeight: 720 }}
            >
              <span className="block">{hero.titleLead}</span>
              <span className="mt-2 block w-fit rounded-sm bg-pe px-2 pb-2 pt-1">
                {hero.titleEmphasis}
              </span>
            </h1>

            <p className="mt-7 max-w-[40ch] text-lg leading-[1.55] text-ink-dim">
              {hero.lead}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={localePath(locale, "/contact")}
                className="group inline-flex items-center gap-2.5 rounded-sm bg-ink px-5 py-3.5 text-base text-paper no-underline transition-colors duration-200 ease-out hover:bg-pe hover:text-ink"
                style={{ fontStretch: "94%", fontWeight: 650 }}
              >
                {hero.primary}
                <ArrowRight className="size-[18px] transition-transform duration-200 ease-out group-hover:translate-x-1" weight="bold" />
              </Link>
              <Link
                href={localePath(locale, "/services")}
                className="group inline-flex items-center gap-2 px-3 py-3.5 text-base text-ink no-underline transition-colors duration-200 ease-out hover:text-pe-deep"
                style={{ fontStretch: "94%", fontWeight: 600 }}
              >
                {hero.secondary}
                <ArrowRight className="size-[17px] transition-transform duration-200 ease-out group-hover:translate-x-1" weight="bold" />
              </Link>
            </div>
          </div>

          <div className="hero-enter min-w-0 rounded-md border border-rule-strong bg-paper/92 p-4 shadow-[0_24px_80px_oklch(19%_0.018_145/0.09)] backdrop-blur-sm sm:p-6" style={{ animationDelay: "170ms" }}>
            <PatchField hero={hero} />
          </div>
        </div>

        <ul className="hero-enter mt-8 grid overflow-hidden rounded-md border border-rule bg-paper/88 sm:grid-cols-2 lg:grid-cols-4" style={{ animationDelay: "260ms" }}>
          {hero.spec.map((item) => (
            <li key={item.tag} className="flex items-center gap-3 border-b border-rule px-4 py-3.5 last:border-b-0 sm:border-r sm:last:border-r-0 lg:border-b-0">
              <Marker tone={item.tag === "EU" ? "pe" : "quiet"} className="shrink-0">
                {item.tag}
              </Marker>
              <span className="text-sm leading-snug text-ink-dim">{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
