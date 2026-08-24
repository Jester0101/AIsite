import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import type { Dict } from "@/content/en";
import type { Locale } from "@/lib/i18n";
import { directionService, localePath } from "@/lib/routes";
import { DirectionChain } from "@/components/directions/DirectionChain";

/**
 * The catalogue, shown all at once.
 *
 * It used to live on the home page behind four tabs, which meant three
 * quarters of the range was hidden behind clicks and the reader had to name
 * their own problem before it would show them anything — the exact assumption
 * the diagnostic exists to remove. Here, on the page whose job *is* the
 * catalogue, every chain is visible in one look and each keeps its own shape:
 * a splice, a gate, an uninterrupted route.
 *
 * One entry per row rather than a two-up grid. Halved, the chain's terminals
 * came out at 110px and "Structured content" broke across the middle of the
 * word; at full width the wires are also long enough to read as wires, which
 * is the entire point of drawing them.
 */
export function ServiceRack({
  directions,
  cta,
  locale,
}: {
  directions: Dict["directions"];
  cta: string;
  locale: Locale;
}) {
  return (
    <div className="grid gap-px overflow-hidden rounded-md border border-rule-strong bg-rule">
      {directions.items.map((item) => (
        <article
          key={item.id}
          className="grid gap-8 bg-paper p-6 md:p-9 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-14"
        >
          <div>
            <p className="text-sm font-semibold text-pe-deep">{item.name}</p>
            <h2
              className="mt-3 max-w-[18ch] text-balance text-2xl leading-[1.06] tracking-[-0.03em] text-ink md:text-[32px]"
              style={{ fontStretch: "90%", fontWeight: 650 }}
            >
              {item.headline}
            </h2>
            <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-ink-dim">{item.summary}</p>
            <Link
              href={localePath(locale, `/services/${directionService[item.id]}`)}
              className="press group mt-6 inline-flex items-center gap-2 text-base font-semibold text-ink no-underline hover:text-pe-deep"
            >
              {cta}
              <ArrowRight className="size-[18px] transition-transform duration-200 group-hover:translate-x-1" weight="bold" />
            </Link>
          </div>

          <div className="flex min-w-0 flex-col">
            <DirectionChain item={item} labels={directions.chain} />
          </div>
        </article>
      ))}
    </div>
  );
}
