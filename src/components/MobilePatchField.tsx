import { useId } from "react";
import { CaretDown } from "@phosphor-icons/react";
import type { Dict } from "@/content/en";
import { Marker, roleColor } from "./ui";
import { PatchLamp } from "./PatchLamp";

type Hero = Dict["hero"];
type Process = Hero["processes"][number];

const MOBILE_FIELD_W = 72;
const MOBILE_ROW_H = 64;

export function MobilePatchField({
  hero,
  process,
}: {
  hero: Hero;
  process: Process;
}) {
  const routes = process.routes.map((route, index) => ({
    ...route,
    key: `${process.id}-${route.from}-${route.to}-${route.role}-${index}`,
  }));
  const leftRoutes = [...routes].sort((a, b) => a.from - b.from);
  const rightRoutes = [...routes].sort((a, b) => a.to - b.to);
  const leftPosition = new Map(leftRoutes.map((route, index) => [route.key, index]));
  const rightPosition = new Map(rightRoutes.map((route, index) => [route.key, index]));
  const fieldHeight = routes.length * MOBILE_ROW_H;
  const glowFilterId = `patch-glow-mobile-${useId().replace(/:/g, "")}`;

  const jumper = (routeKey: string) => {
    const leftIndex = leftPosition.get(routeKey) ?? 0;
    const rightIndex = rightPosition.get(routeKey) ?? 0;
    const y1 = leftIndex * MOBILE_ROW_H + MOBILE_ROW_H / 2;
    const y2 = rightIndex * MOBILE_ROW_H + MOBILE_ROW_H / 2;
    return `M0 ${y1} C 24 ${y1}, 48 ${y2}, ${MOBILE_FIELD_W} ${y2}`;
  };

  return (
    <div className="-mx-4 mt-5 md:hidden">
      <div className="overflow-hidden rounded-md border border-rule-strong bg-paper">
        <div className="grid grid-cols-[minmax(0,1fr)_72px_minmax(0,1fr)] items-end border-b border-rule bg-paper-2 px-3 py-3">
          <span className="marker-quiet max-w-[11ch]">{hero.leftLabel}</span>
          <span aria-hidden className="mx-auto h-px w-8 bg-rule-strong" />
          <span className="marker-quiet max-w-[11ch] justify-self-end text-right">
            {hero.rightLabel}
          </span>
        </div>

        <div
          className="grid"
          style={{ gridTemplateColumns: `minmax(0,1fr) ${MOBILE_FIELD_W}px minmax(0,1fr)` }}
        >
          <ol className="border-r border-rule">
            {leftRoutes.map((routed) => {
              const system = hero.systems[routed.from];
              const color = roleColor(routed.role);

              return (
                <li
                  key={`${routed.key}-mobile-source`}
                  className="flex h-[64px] min-w-0 items-center gap-2 border-b border-rule px-2 py-1.5 last:border-b-0"
                  style={{
                    backgroundColor: `color-mix(in oklch, ${color} 8%, var(--color-paper))`,
                  }}
                >
                  <div className="min-w-0 flex-1 text-right">
                    <Marker tone="quiet" className="block">
                      {system.tag}
                    </Marker>
                    <p
                      className="mt-2 hyphens-auto break-words text-[12px] leading-[1.15] text-ink"
                      style={{ fontWeight: 650 }}
                    >
                      {system.name}
                    </p>
                  </div>
                  <PatchLamp on color={color} />
                </li>
              );
            })}
          </ol>

          <div className="sheet bg-paper" aria-hidden>
            <svg
              key={process.id}
              width={MOBILE_FIELD_W}
              height={fieldHeight}
              viewBox={`0 0 ${MOBILE_FIELD_W} ${fieldHeight}`}
              className="block"
            >
              <defs>
                <filter id={glowFilterId} x="-200%" y="-200%" width="500%" height="500%">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="1.3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {routes.map((routed, index) => {
                const color = roleColor(routed.role);
                const d = jumper(routed.key);

                return (
                  <g key={`${routed.key}-mobile-wire`}>
                    <path
                      className="wire-draw"
                      d={d}
                      pathLength={100}
                      fill="none"
                      stroke={color}
                      strokeWidth={6}
                      strokeOpacity={0.24}
                      strokeLinecap="round"
                      style={{ animationDelay: `${index * 90}ms` }}
                    />
                    <path
                      className="wire-draw"
                      d={d}
                      pathLength={100}
                      fill="none"
                      stroke={color}
                      strokeWidth={2.25}
                      strokeLinecap="round"
                      style={{ animationDelay: `${index * 90}ms` }}
                    />
                    <path
                      className="continuity"
                      d={d}
                      pathLength={100}
                      fill="none"
                      stroke="var(--color-paper)"
                      strokeWidth={1.15}
                      strokeLinecap="round"
                      style={{ animationDelay: `${index * 240}ms` }}
                    />
                    <circle
                      className="patch-packet"
                      aria-hidden
                      r={2.5}
                      fill={color}
                      filter={`url(#${glowFilterId})`}
                      style={{
                        offsetPath: `path("${d}")`,
                        animationDelay: `${320 + index * 260}ms`,
                      }}
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          <ol className="border-l border-rule">
            {rightRoutes.map((routed) => {
              const outcome = hero.outcomes[routed.to];
              const color = roleColor(routed.role);

              return (
                <li
                  key={`${routed.key}-mobile-outcome`}
                  className="flex h-[64px] min-w-0 items-center gap-2 border-b border-rule px-2 py-1.5 last:border-b-0"
                  style={{
                    backgroundColor: `color-mix(in oklch, ${color} 8%, var(--color-paper))`,
                  }}
                >
                  <PatchLamp on color={color} />
                  <div className="min-w-0 flex-1">
                    <Marker tone="quiet" className="block">
                      {outcome.tag}
                    </Marker>
                    <p className="mt-2 hyphens-auto break-words text-[12px] leading-[1.15] text-ink-dim line-through decoration-rule-strong decoration-[1.5px]">
                      {outcome.name}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <details className="group mt-3 rounded-sm border border-rule bg-paper">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 marker:hidden">
          <span className="marker-quiet">{hero.legendLabel}</span>
          <CaretDown
            aria-hidden
            className="size-[16px] shrink-0 transition-transform duration-200 group-open:rotate-180"
            weight="bold"
          />
        </summary>
        <dl className="grid gap-3 border-t border-rule px-4 py-4">
          {hero.legend.map((item) => (
            <div key={item.role} className="flex items-center gap-3">
              <dt className="sr-only">{hero.legendLabel}</dt>
              <span
                aria-hidden
                className="h-[3px] w-7 shrink-0 rounded-full"
                style={{ backgroundColor: roleColor(item.role) }}
              />
              <dd className="text-xs leading-relaxed text-ink-dim">{item.label}</dd>
            </div>
          ))}
        </dl>
      </details>
    </div>
  );
}
