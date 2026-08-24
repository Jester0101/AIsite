"use client";

import { useEffect, useId, useRef, useState, type PointerEvent, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, CaretDown, WarningCircle } from "@phosphor-icons/react";
import type { PagesContent } from "@/content/pages";
import type { Locale } from "@/lib/i18n";
import { localePath } from "@/lib/routes";
import { Marker } from "./ui";

/** Long enough to read one friction before the next one is routed in. */
const CYCLE_MS = 5200;

/** No card open. A reader who closes the last one is allowed to see nothing. */
const NONE = -1;

/** One stop on the route: a system the work passes through, printed as a tag. */
function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="font-tag whitespace-nowrap rounded-sm border border-rule-strong bg-paper-2 px-[9px] py-[7px] text-[10px] font-semibold uppercase leading-none tracking-[0.08em] text-ink md:px-[11px] md:py-2 md:text-[11px]">
      {children}
    </span>
  );
}

/**
 * The route a broken handoff takes, and the probe a reader can run over it.
 *
 * The break used to only play itself: a dot travelling the dashed line on a
 * loop. That is a demonstration, not proof, so on a real pointer (never on
 * touch, where there is no hover to take over) the cursor itself becomes the
 * instrument — a crosshair reading a fixed "no continuity", the way an open
 * circuit reads on a real meter. The travelling dot pauses while the reader
 * is holding the probe themselves.
 */
function RouteBreakZone({ label, children }: { label: string; children: ReactNode }) {
  const zoneRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const [probing, setProbing] = useState(false);
  const [probeReady, setProbeReady] = useState(false);

  useEffect(() => {
    setProbeReady(window.matchMedia("(hover: hover) and (min-width: 768px)").matches);
  }, []);

  /*
    The position is written straight to the node, not through state: a
    setState on every pointermove would re-render this subtree dozens of
    times a second for no reason the eye can see, and on this page that
    render pressure was landing as paint glitches on unrelated rows. Only
    "am I probing at all" is state — it changes twice per hover, not once
    per pixel.
  */
  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !zoneRef.current) return;
    const rect = zoneRef.current.getBoundingClientRect();
    if (cursorRef.current) {
      cursorRef.current.style.left = `${event.clientX - rect.left}px`;
    }
    if (!probing) setProbing(true);
  };

  return (
    <div
      ref={zoneRef}
      className={`relative mt-5 md:mt-[34px] md:pt-2 ${probeReady ? "route-probe-zone" : ""}`}
      onPointerMove={probeReady ? onMove : undefined}
      onPointerLeave={probeReady ? () => setProbing(false) : undefined}
    >
      <div aria-hidden className="absolute inset-x-0 top-[15px] border-t border-dashed border-rule-strong md:top-[34px]" />
      <div
        aria-hidden
        className={`route-break absolute top-[30px] hidden size-[9px] rounded-full bg-pe-deep md:block ${probing ? "route-break-held" : ""}`}
      />
      {children}

      {probeReady ? (
        <div
          ref={cursorRef}
          aria-hidden
          className={`route-probe-cursor pointer-events-none absolute top-[30px] z-10 hidden md:block ${probing ? "" : "route-probe-cursor-idle"}`}
        >
          {/* centred exactly on the tracked point via an explicit transform, not a Tailwind translate utility: the negative-fraction pair (-translate-x-1/2 -translate-y-1/2) silently compiled to no transform at all in this build */}
          <svg
            width="26"
            height="26"
            viewBox="0 0 26 26"
            className="absolute left-0 top-0"
            style={{ transform: "translate(-50%, -50%)" }}
          >
            <circle cx="13" cy="13" r="7.5" fill="none" stroke="var(--color-fault)" strokeWidth="1.25" opacity="0.45" />
            <circle cx="13" cy="13" r="2.75" fill="var(--color-fault)" />
            <line x1="13" y1="0.5" x2="13" y2="7" stroke="var(--color-fault)" strokeWidth="1.75" />
            <line x1="13" y1="19" x2="13" y2="25.5" stroke="var(--color-fault)" strokeWidth="1.75" />
            <line x1="0.5" y1="13" x2="7" y2="13" stroke="var(--color-fault)" strokeWidth="1.75" />
            <line x1="19" y1="13" x2="25.5" y2="13" stroke="var(--color-fault)" strokeWidth="1.75" />
          </svg>
          <span
            className="font-tag absolute left-[18px] whitespace-nowrap rounded-sm border border-fault/40 bg-ink px-2 py-1 text-[10px] font-semibold uppercase leading-none tracking-[0.08em] text-fault"
            style={{ top: 0, transform: "translateY(-50%)" }}
          >
            {label}
          </span>
        </div>
      ) : null}
    </div>
  );
}

/**
 * Friction as a terminal strip: three rows on a rail, one energised at a time.
 * Opening a row exposes the route the work is supposed to take and the fault
 * lamp at the end of it — the handoff that never completes is the argument,
 * so it is drawn rather than asserted.
 */
export function ProblemFunnel({ content, locale }: { content: PagesContent["homeProblems"]; locale: Locale }) {
  const [open, setOpen] = useState(0);
  const [auto, setAuto] = useState(true);
  const panelId = useId();

  /*
    The section introduces itself, then hands over control for good at the
    first click: nothing may move under a reader who has taken the wheel.
    Reduced motion never gets the tour — content that reshuffles itself is
    exactly what that preference is asking us to stop doing.
  */
  useEffect(() => {
    if (!auto) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setOpen((current) => (current + 1) % content.cards.length);
    }, CYCLE_MS);

    return () => window.clearInterval(timer);
  }, [auto, content.cards.length]);

  return (
    <section className="sheet border-b border-rule bg-paper-2">
      <div className="mx-auto w-full max-w-[1240px] px-4 py-10 sm:px-8 md:py-[108px]">
        <div className="grid items-end gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
          <div>
            <Marker>{content.marker}</Marker>
            <h2
              className="mt-5 max-w-[20ch] text-balance text-4xl leading-[0.98] tracking-[-0.04em] text-ink sm:text-5xl md:mt-[30px] md:text-[60px] md:leading-[0.94] md:tracking-[-0.045em]"
              style={{ fontStretch: "86%", fontWeight: 680 }}
            >
              {content.title}
            </h2>
          </div>
          <p className="max-w-[40ch] text-base leading-relaxed text-ink-dim md:text-lg lg:mb-2">{content.lead}</p>
        </div>

        <ol className="mt-9 grid md:mt-13">
          {content.cards.map((card, index) => {
            const isOpen = index === open;
            const rowId = `${panelId}-${index}`;

            return (
              <li
                key={card.title}
                className="border-t border-rule-strong transition-colors duration-[250ms]"
                style={{ backgroundColor: isOpen ? "var(--color-paper)" : "transparent" }}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={rowId}
                  onClick={() => {
                    setAuto(false);
                    setOpen(isOpen ? NONE : index);
                  }}
                  className="press press-row grid w-full cursor-pointer grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-[14px] py-5 text-left md:grid-cols-[118px_minmax(0,1fr)_44px] md:items-center md:gap-7 md:px-2 md:py-[34px]"
                >
                  <span
                    className="font-tag text-xl leading-none transition-colors duration-[250ms] md:text-[44px] md:leading-[0.8] md:tracking-[-0.04em]"
                    style={{ color: isOpen ? "var(--color-pe-deep)" : "var(--color-rule-strong)" }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className="text-[22px] leading-[1.1] tracking-[-0.025em] transition-colors duration-[250ms] md:text-[34px] md:leading-[1.04] md:tracking-[-0.032em]"
                    style={{ fontStretch: "92%", fontWeight: 650, color: isOpen ? "var(--color-ink)" : "var(--color-ink-dim)" }}
                  >
                    {card.title}
                  </span>
                  <span className="flex items-center justify-end gap-2">
                    {/* the fault lamp only exists once its route is on show */}
                    <span
                      aria-hidden
                      className={`hidden size-[9px] shrink-0 rounded-full bg-fault transition-transform duration-300 ease-out md:block ${isOpen ? "fault-blink scale-100" : "scale-0"}`}
                    />
                    <CaretDown
                      weight="bold"
                      aria-hidden
                      className="mt-1 size-5 shrink-0 text-ink-dim transition-transform duration-[380ms] ease-out md:mt-0"
                      style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                    />
                  </span>
                </button>

                {/*
                  0fr to 1fr rather than a fixed max-height: the row opens to
                  whatever the copy needs, so a longer translation cannot be
                  clipped by a number picked on the canvas.
                */}
                <div
                  id={rowId}
                  aria-hidden={!isOpen}
                  className="grid overflow-hidden transition-[grid-template-rows,opacity] duration-[480ms] ease-out"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr", opacity: isOpen ? 1 : 0 }}
                >
                  <div className="min-h-0">
                    <div className="grid pb-6 pl-[34px] md:grid-cols-[118px_minmax(0,1fr)] md:gap-7 md:px-2 md:pb-7 md:pl-2">
                      <span aria-hidden className="hidden md:block" />
                      <div>
                        <p className="max-w-[52ch] text-[15px] leading-relaxed text-ink-dim md:text-lg">{card.body}</p>

                        {/* the route the work should take, and where it stops */}
                        <RouteBreakZone label={content.probe}>
                          <div className="relative flex flex-wrap items-center gap-[10px] md:gap-4">
                            {card.chips.slice(0, -1).map((chip) => (
                              <Chip key={chip}>{chip}</Chip>
                            ))}
                            {/*
                              The lamp travels with the last stop rather than
                              wrapping alone: a fault that ends up on its own
                              line is no longer terminating anything.
                            */}
                            <span className="flex items-center gap-[10px] md:gap-4">
                              <Chip>{card.chips[card.chips.length - 1]}</Chip>
                              <span aria-hidden className="fault-blink size-[9px] shrink-0 rounded-full bg-fault md:size-[11px]" />
                            </span>
                          </div>
                        </RouteBreakZone>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <Link
          href={localePath(locale, "/questions")}
          className="press press-row group mt-5 flex items-center justify-between gap-3 rounded-md bg-ink px-4 py-[22px] text-lg text-paper no-underline hover:bg-pe hover:text-ink md:mt-7 md:gap-4 md:px-9 md:py-5 md:text-[22px]"
          style={{ fontStretch: "92%", fontWeight: 650, letterSpacing: "-0.02em" }}
        >
          <span className="flex items-center gap-4">
            <WarningCircle weight="duotone" aria-hidden className="hidden size-[26px] shrink-0 md:block" />
            {content.action}
          </span>
          <ArrowRight
            weight="bold"
            aria-hidden
            className="size-[22px] shrink-0 transition-transform duration-200 group-hover:translate-x-1 md:size-[26px]"
          />
        </Link>
      </div>
    </section>
  );
}
