"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { Dict } from "@/content/en";
import { Marker, roleColor } from "./ui";
import { MobilePatchField } from "./MobilePatchField";
import { PatchLamp } from "./PatchLamp";

const FIELD_W = 144;
const FALLBACK_ROW = 58;

type Centres = { left: number[]; right: number[]; height: number };

export function PatchField({ hero }: { hero: Dict["hero"] }) {
  const [active, setActive] = useState(0);
  const process = hero.processes[active];
  const headingId = useId();
  const glowFilterId = `patch-glow-${useId().replace(/:/g, "")}`;

  const frameRef = useRef<HTMLDivElement>(null);
  const leftRefs = useRef<Array<HTMLLIElement | null>>([]);
  const rightRefs = useRef<Array<HTMLLIElement | null>>([]);

  const fallback: Centres = {
    left: hero.systems.map((_, i) => i * FALLBACK_ROW + FALLBACK_ROW / 2),
    right: hero.outcomes.map((_, i) => i * FALLBACK_ROW + FALLBACK_ROW / 2),
    height: hero.systems.length * FALLBACK_ROW,
  };
  const [centres, setCentres] = useState<Centres>(fallback);

  /** Wires land on measured terminals, so a row may wrap to any height. */
  const measure = useCallback(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const box = frame.getBoundingClientRect();
    // Hidden below md, or measured before layout: keep the even fallback
    // rather than collapsing the field to a zero-height viewBox.
    if (box.height === 0) return;
    const centreOf = (el: HTMLLIElement | null) => {
      if (!el) return 0;
      const rect = el.getBoundingClientRect();
      return rect.top - box.top + rect.height / 2;
    };
    setCentres({
      left: leftRefs.current.map(centreOf),
      right: rightRefs.current.map(centreOf),
      height: box.height,
    });
  }, []);

  useLayoutEffect(() => {
    measure();
    const frame = frameRef.current;
    if (!frame || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    for (const el of [...leftRefs.current, ...rightRefs.current]) {
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [measure]);

  useEffect(() => {
    if (!document.fonts?.ready) return;
    document.fonts.ready.then(measure).catch(() => {});
  }, [measure]);

  const litLeft = new Map<number, string>();
  const litRight = new Map<number, string>();
  for (const routed of process.routes) {
    litLeft.set(routed.from, routed.role);
    litRight.set(routed.to, routed.role);
  }

  const jumper = (from: number, to: number) => {
    const y1 = centres.left[from] ?? 0;
    const y2 = centres.right[to] ?? 0;
    return `M0 ${y1} C 68 ${y1}, 122 ${y2}, ${FIELD_W} ${y2}`;
  };

  return (
    <div className="w-full">
      <div className="flex items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-3">
          <Marker tone="pe">{hero.designation}</Marker>
          <span className="marker-quiet">{hero.fieldLabel}</span>
        </div>
        <span className="marker-quiet hidden md:inline">{hero.fieldHint}</span>
      </div>

      <p className="mt-4 text-sm text-ink md:hidden" style={{ fontWeight: 650 }}>
        {hero.fieldHint}
      </p>

      <div
        className="mt-3 grid grid-cols-3 gap-px overflow-hidden rounded-sm border border-rule-strong bg-rule md:flex md:flex-wrap"
        role="group"
        aria-labelledby={headingId}
      >
        <span id={headingId} className="sr-only">
          {hero.fieldHint}
        </span>
        {hero.processes.map((item, index) => {
          const selected = index === active;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(index)}
              className={`press min-h-[58px] min-w-0 px-2 py-3 text-center text-xs leading-tight md:min-h-0 md:flex-1 md:px-4 md:text-left md:text-sm ${
                selected
                  ? "bg-pe text-ink"
                  : "bg-paper text-ink-dim hover:bg-paper-3 hover:text-ink"
              }`}
              style={{ fontStretch: "96%", fontWeight: selected ? 600 : 500 }}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <p
        aria-live="polite"
        className="mt-4 max-w-[58ch] text-[15px] leading-relaxed text-ink-dim md:min-h-[2.75rem] md:text-sm"
      >
        {process.summary}
      </p>

      {/* Desktop: the field itself, wires landing on measured terminals */}
      <div className="mt-5 hidden md:block">
        <div className="flex items-end justify-between pb-2">
          <span className="marker-quiet">{hero.leftLabel}</span>
          <span className="marker-quiet">{hero.rightLabel}</span>
        </div>

        <div className="sheet rounded-sm border border-rule-strong bg-paper">
          <div
            ref={frameRef}
            className="grid"
            style={{ gridTemplateColumns: `minmax(0,1fr) ${FIELD_W}px minmax(0,1fr)` }}
          >
            <ul className="border-r border-rule">
              {hero.systems.map((system, index) => {
                const role = litLeft.get(index);
                return (
                  <li
                    key={system.tag}
                    ref={(el) => {
                      leftRefs.current[index] = el;
                    }}
                    className={`flex min-h-[58px] min-w-0 items-center justify-end gap-2 border-b border-rule px-2 py-2.5 transition-colors duration-300 ease-out last:border-b-0 ${
                      role ? "bg-paper" : "bg-transparent"
                    }`}
                    style={
                      role
                        ? {
                            backgroundColor: `color-mix(in oklch, ${roleColor(role)} 8%, var(--color-paper))`,
                          }
                        : undefined
                    }
                  >
                    <span
                      className={`min-w-0 flex-1 hyphens-auto break-words text-right text-sm leading-tight transition-colors duration-300 ease-out ${
                        role ? "text-ink" : "text-ink-dim"
                      }`}
                      style={{ fontWeight: role ? 600 : 400 }}
                    >
                      {system.name}
                    </span>
                    <Marker tone="quiet" className="shrink-0">
                      {system.tag}
                    </Marker>
                    <PatchLamp on={Boolean(role)} color={roleColor(role ?? "signal")} />
                  </li>
                );
              })}
            </ul>

            <svg
              width={FIELD_W}
              height={centres.height}
              viewBox={`0 0 ${FIELD_W} ${centres.height}`}
              className="block"
              role="img"
              aria-label={process.summary}
            >
              <defs>
                {/* a tight halo, not a bloom: this is drawing paper, not neon */}
                <filter id={glowFilterId} x="-200%" y="-200%" width="500%" height="500%">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="1.3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {centres.left.map((y, index) => (
                <line
                  key={`stub-l-${index}`}
                  x1={0}
                  y1={y}
                  x2={9}
                  y2={y}
                  stroke="var(--color-rule-strong)"
                  strokeWidth={1}
                />
              ))}
              {centres.right.map((y, index) => (
                <line
                  key={`stub-r-${index}`}
                  x1={FIELD_W - 9}
                  y1={y}
                  x2={FIELD_W}
                  y2={y}
                  stroke="var(--color-rule-strong)"
                  strokeWidth={1}
                />
              ))}

              {process.routes.map((routed, index) => {
                const color = roleColor(routed.role);
                const d = jumper(routed.from, routed.to);
                return (
                  <g key={`${process.id}-${routed.from}-${routed.to}`}>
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
                    {/* the packet: current riding the same path the wire is drawn from */}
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

            <ul className="border-l border-rule">
              {hero.outcomes.map((outcome, index) => {
                const role = litRight.get(index);
                return (
                  <li
                    key={outcome.tag}
                    ref={(el) => {
                      rightRefs.current[index] = el;
                    }}
                    className="flex min-h-[58px] min-w-0 items-center gap-2 border-b border-rule px-2 py-2.5 last:border-b-0"
                    style={
                      role
                        ? {
                            backgroundColor: `color-mix(in oklch, ${roleColor(role)} 8%, var(--color-paper))`,
                          }
                        : undefined
                    }
                  >
                    <PatchLamp on={Boolean(role)} color={roleColor(role ?? "signal")} />
                    <Marker tone="quiet" className="shrink-0">
                      {outcome.tag}
                    </Marker>
                    <span
                      className={`min-w-0 flex-1 hyphens-auto break-words text-sm leading-tight transition-colors duration-300 ease-out ${
                        role
                          ? "text-ink-dim line-through decoration-rule-strong decoration-[1.5px]"
                          : "text-ink-dim"
                      }`}
                    >
                      {outcome.name}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      <MobilePatchField hero={hero} process={process} />

      <dl className="mt-5 hidden flex-wrap gap-x-6 gap-y-2 md:flex">
        <dt className="marker-quiet self-center">{hero.legendLabel}</dt>
        {hero.legend.map((item) => (
          <dd key={item.role} className="flex items-center gap-2 text-xs text-ink-dim">
            <span
              aria-hidden
              className="h-[3px] w-5 rounded-full"
              style={{ backgroundColor: roleColor(item.role) }}
            />
            {item.label}
          </dd>
        ))}
      </dl>
    </div>
  );
}
