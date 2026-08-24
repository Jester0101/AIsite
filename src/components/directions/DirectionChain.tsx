"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import type { ChainLabels, DirectionItem } from "./types";
import { Marker, roleColor } from "../ui";
import { PatchLamp } from "../PatchLamp";

/**
 * The four directions used to share one diagram: three cards in a row, an icon
 * in a circle, an arrow between them, a green tick underneath. Web and AI were
 * byte-for-byte the same component with different icons, which is the tell —
 * a diagram that can be reused unchanged for two different claims is not
 * describing either of them.
 *
 * Here the shape of the chain *is* the claim, and every label already exists
 * in the copy:
 *
 *   web         one source feeds a single output that lands twice
 *   software    the built part is spliced into a line that already runs
 *   automation  one uninterrupted route, the signal running end to end
 *   ai          the route terminates at a gate, and stops there unless a
 *               person passes it
 *
 * Terminals are HTML so translations can wrap; the wires are an SVG layer
 * measured against them, the same way the hero patch field works.
 */

type Topology = "split" | "insert" | "through" | "gate";

const topologyByDirection: Record<string, Topology> = {
  web: "split",
  software: "insert",
  automation: "through",
  ai: "gate",
};

type Anchor = { x: number; y: number };

export function DirectionChain({ item, labels }: { item: DirectionItem; labels: ChainLabels }) {
  const topology = topologyByDirection[item.id] ?? "through";
  const color = roleColor(item.role);
  const { primary, secondary, tertiary, status, result } = item.visual;

  const frameRef = useRef<HTMLDivElement>(null);
  const stationRefs = useRef<Array<HTMLLIElement | null>>([]);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const [anchors, setAnchors] = useState<{ left: Anchor; right: Anchor }[]>([]);

  const measure = useCallback(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    // Hidden at this breakpoint, or measured before layout: leave the last
    // good geometry rather than collapsing every wire onto the origin.
    if (rect.width === 0 || rect.height === 0) return;

    setBox({ w: rect.width, h: rect.height });
    setAnchors(
      stationRefs.current.map((el) => {
        if (!el) return { left: { x: 0, y: 0 }, right: { x: 0, y: 0 } };
        const s = el.getBoundingClientRect();
        const y = s.top - rect.top + s.height / 2;
        return {
          left: { x: s.left - rect.left, y },
          right: { x: s.right - rect.left, y },
        };
      }),
    );
  }, []);

  useLayoutEffect(() => {
    measure();
    const frame = frameRef.current;
    if (!frame || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    for (const el of stationRefs.current) if (el) observer.observe(el);
    return () => observer.disconnect();
  }, [measure, item.id]);

  const stations = [
    { label: primary, tag: labels.in, lit: true },
    { label: secondary, tag: topology === "insert" ? labels.insert : labels.via, lit: true },
    // On the AI chain the last station is the person, not the output: the
    // work waits there, so it is a gate and it is not lit until they pass it.
    { label: tertiary, tag: topology === "gate" ? labels.gate : labels.out, lit: topology !== "gate" },
  ];

  /** A jumper between two anchors, flattened where the drop is small. */
  const wire = (from: Anchor, to: Anchor) => {
    const span = Math.max(24, (to.x - from.x) * 0.55);
    return `M${from.x} ${from.y} C ${from.x + span} ${from.y}, ${to.x - span} ${to.y}, ${to.x} ${to.y}`;
  };

  const ready = anchors.length === stations.length && box.w > 0;

  return (
    <div className="mt-7 flex flex-1 flex-col">
      {/* Desktop and tablet: the measured chain */}
      <div ref={frameRef} className="relative hidden flex-1 items-center sm:flex">
        <ol className="relative z-10 grid w-full grid-cols-3 gap-8 lg:gap-12">
          {stations.map((station, index) => (
            <li
              key={station.label}
              ref={(el) => {
                stationRefs.current[index] = el;
              }}
              className="flex min-h-[112px] min-w-0 flex-col justify-between gap-3 rounded-sm border border-rule-strong bg-paper px-3.5 py-3.5"
              style={
                station.lit
                  ? { backgroundColor: `color-mix(in oklch, ${color} 7%, var(--color-paper))` }
                  : undefined
              }
            >
              <div className="flex items-center justify-between gap-2">
                <Marker tone="quiet">{station.tag}</Marker>
                <span className="flex items-center gap-1.5">
                  <PatchLamp on={station.lit} color={color} />
                  {/* web lands the same output twice: one terminal, two lamps */}
                  {topology === "split" && index === 2 ? <PatchLamp on color={color} /> : null}
                </span>
              </div>
              <span
                className="hyphens-auto text-sm leading-tight text-ink"
                style={{ fontWeight: station.lit ? 600 : 400 }}
              >
                {station.label}
              </span>
            </li>
          ))}
        </ol>

        {ready ? (
          <svg
            aria-hidden
            width={box.w}
            height={box.h}
            viewBox={`0 0 ${box.w} ${box.h}`}
            className="pointer-events-none absolute inset-0"
          >
            {anchors.slice(0, -1).map((from, index) => {
              const to = anchors[index + 1];
              const d = wire(from.right, to.left);
              // On the insert, the second leg is what the studio added; on the
              // gate, the last leg only exists once a person has passed it.
              const provisional = topology === "gate" && index === 1;
              return (
                <g key={`leg-${index}`}>
                  <path
                    className="wire-draw"
                    d={d}
                    pathLength={100}
                    fill="none"
                    stroke={color}
                    strokeWidth={6}
                    strokeOpacity={0.2}
                    strokeLinecap="round"
                    style={{ animationDelay: `${index * 110}ms` }}
                  />
                  <path
                    className="wire-draw"
                    d={d}
                    pathLength={100}
                    fill="none"
                    stroke={color}
                    strokeWidth={2.25}
                    strokeLinecap="round"
                    strokeDasharray={provisional ? "5 5" : undefined}
                    style={{ animationDelay: `${index * 110}ms` }}
                  />
                  {!provisional ? (
                    <path
                      className="continuity"
                      d={d}
                      pathLength={100}
                      fill="none"
                      stroke="var(--color-paper)"
                      strokeWidth={1.15}
                      strokeLinecap="round"
                      style={{ animationDelay: `${index * 260}ms` }}
                    />
                  ) : null}
                </g>
              );
            })}

            {/* the insert: the built part hangs off a line that already runs */}
            {topology === "insert" ? (
              <path
                d={`M${anchors[0].right.x} ${anchors[0].right.y} L${anchors[2].left.x} ${anchors[2].left.y}`}
                fill="none"
                stroke="var(--color-rule-strong)"
                strokeWidth={1}
                strokeDasharray="4 6"
              />
            ) : null}
          </svg>
        ) : null}
      </div>

      {/* Mobile: the same chain read top to bottom, on a rail rather than wires */}
      <ol className="relative grid gap-2 sm:hidden">
        <span aria-hidden className="absolute bottom-6 left-[15px] top-6 w-px bg-rule-strong" />
        {stations.map((station) => (
          <li key={station.label} className="relative flex items-center gap-3">
            <PatchLamp on={station.lit} color={color} />
            <span className="flex min-w-0 flex-1 items-center gap-2 rounded-sm border border-rule-strong bg-paper px-3 py-2.5">
              <Marker tone="quiet">{station.tag}</Marker>
              <span className="min-w-0 flex-1 text-sm leading-tight text-ink">{station.label}</span>
            </span>
          </li>
        ))}
      </ol>

      {/* the readout: state on the left, what the chain produced on the right */}
      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-rule pt-3 sm:mt-auto">
        <span className="marker-quiet" style={{ color: topology === "gate" ? "var(--color-ink)" : undefined }}>
          {status}
        </span>
        <span className="min-w-0 flex-1 text-right text-sm leading-snug text-ink-dim">{result}</span>
      </div>
    </div>
  );
}
