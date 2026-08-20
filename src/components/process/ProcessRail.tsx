"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { CaretDown, CheckCircle } from "@phosphor-icons/react";
import type { PagesContent, ProcessStage } from "@/content/pages";

const phaseSpans = [2, 1, 2, 2] as const;

function DetailColumns({
  stage,
  labels,
  compact = false,
}: {
  stage: ProcessStage;
  labels: PagesContent["common"];
  compact?: boolean;
}) {
  const columns = [
    [labels.client, stage.client],
    [labels.studio, stage.studio],
    [labels.systems, stage.systems],
  ] as const;

  return (
    <div className={compact ? "grid gap-5" : "grid gap-7 md:grid-cols-3"}>
      {columns.map(([label, value]) => (
        <div key={label} className="border-t border-rule-strong pt-4">
          <span className="marker-quiet text-pe-deep">{label}</span>
          <p className="mt-4 max-w-[34ch] text-sm leading-relaxed text-ink-dim">{value}</p>
        </div>
      ))}
    </div>
  );
}

export function ProcessRail({ process, labels }: { process: PagesContent["process"]; labels: PagesContent["common"] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const railId = useId().replaceAll(":", "");
  const activeStage = process.stages[activeIndex];
  const progress = (activeIndex + 1) / process.stages.length;

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | undefined;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % process.stages.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + process.stages.length) % process.stages.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = process.stages.length - 1;
    if (nextIndex === undefined) return;

    event.preventDefault();
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <section id="process-rail" className="scroll-mt-24" aria-label={process.marker}>
      <div className="hidden lg:block">
        <div className="grid grid-cols-7">
          {process.phases.map((phase, index) => (
            <p
              key={phase}
              className="pb-3 font-tag text-[9px] font-semibold uppercase leading-relaxed tracking-[0.08em] text-ink-dim"
              style={{ gridColumn: `span ${phaseSpans[index]} / span ${phaseSpans[index]}` }}
            >
              {phase}
            </p>
          ))}
        </div>

        <div className="process-rail-track relative h-[11px] overflow-hidden border-y border-ink" aria-hidden>
          <span
            className="absolute inset-0 origin-left bg-pe transition-transform duration-500 ease-[var(--ease-out)] motion-reduce:transition-none"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>

        <div role="tablist" aria-label={process.marker} className="grid grid-cols-7">
          {process.stages.map((stage, index) => {
            const selected = activeIndex === index;
            const tabId = `${railId}-tab-${stage.id}`;
            const panelId = `${railId}-panel`;
            return (
              <button
                key={stage.id}
                ref={(node) => { tabRefs.current[index] = node; }}
                id={tabId}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={panelId}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => handleTabKey(event, index)}
                className="min-h-[132px] border-l border-rule-strong px-4 py-5 text-left transition-colors duration-300 last:border-r hover:bg-paper-3 focus-visible:relative"
              >
                <span className="flex min-h-4 items-center gap-2 font-tag text-[10px] font-semibold text-ink-dim">
                  {selected ? <span aria-hidden className="size-1.5 rounded-full bg-pe-deep" /> : null}
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={`mt-4 block text-xl leading-none tracking-[-0.025em] ${selected ? "text-ink" : "text-ink-dim"}`} style={{ fontWeight: selected ? 680 : 570 }}>
                  {stage.label}
                </span>
                <span className="mt-3 block text-xs leading-snug text-ink-dim">{stage.note}</span>
              </button>
            );
          })}
        </div>

        <div
          key={activeStage.id}
          id={`${railId}-panel`}
          role="tabpanel"
          aria-labelledby={`${railId}-tab-${activeStage.id}`}
          className="step-in mt-10 rounded-md border border-rule-strong bg-paper px-7 py-7 md:px-10 md:py-9"
        >
          <div className="mb-8 flex items-start justify-between gap-8 border-b border-rule pb-7">
            <h2 className="text-3xl leading-none tracking-[-0.035em] text-ink" style={{ fontStretch: "88%", fontWeight: 680 }}>
              {String(activeIndex + 1).padStart(2, "0")} / {activeStage.label}
            </h2>
            <div className="flex max-w-[48%] items-center justify-end gap-3 text-right">
              <span className="marker-quiet shrink-0">{labels.handover}</span>
              <span className="rounded-sm bg-pe px-3 py-1.5 font-tag text-[10px] font-semibold leading-snug text-ink">
                {activeStage.deliverable}
              </span>
            </div>
          </div>
          <DetailColumns stage={activeStage} labels={labels} />
        </div>
      </div>

      <ol className="border-t border-rule-strong lg:hidden">
        {process.stages.map((stage, index) => {
          const open = activeIndex === index;
          const buttonId = `${railId}-mobile-button-${stage.id}`;
          const panelId = `${railId}-mobile-panel-${stage.id}`;
          return (
            <li key={stage.id} className="border-b border-rule-strong">
              <button
                id={buttonId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setActiveIndex(index)}
                className={`grid w-full grid-cols-[2.5rem_1fr_auto] items-center gap-3 px-1 py-5 text-left ${open ? "bg-paper" : "bg-transparent"}`}
              >
                <span className={`font-tag text-[10px] font-semibold ${open ? "text-pe-deep" : "text-ink-dim"}`}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block text-xl leading-tight tracking-[-0.025em] text-ink" style={{ fontWeight: open ? 680 : 570 }}>{stage.label}</span>
                  <span className="mt-1 block text-xs leading-snug text-ink-dim">{stage.note}</span>
                </span>
                <CaretDown aria-hidden className={`size-5 text-pe-deep transition-transform duration-300 motion-reduce:transition-none ${open ? "rotate-180" : ""}`} weight="bold" />
              </button>

              {open ? (
                <div id={panelId} role="region" aria-labelledby={buttonId} className="step-in bg-paper px-4 pb-6 pt-2">
                  <div className="mb-6 flex items-start gap-3 rounded-sm bg-pe p-4 text-ink">
                    <CheckCircle className="mt-0.5 size-[18px] shrink-0" weight="fill" />
                    <div>
                      <span className="marker-quiet text-ink/65">{labels.handover}</span>
                      <p className="mt-2 text-sm font-semibold leading-snug">{stage.deliverable}</p>
                    </div>
                  </div>
                  <DetailColumns stage={stage} labels={labels} compact />
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
