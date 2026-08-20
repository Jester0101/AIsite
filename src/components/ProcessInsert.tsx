"use client";

import { useState, type CSSProperties } from "react";
import {
  BellRinging,
  Browser,
  CheckCircle,
  CursorClick,
  Database,
  EnvelopeSimple,
  FileText,
  GearSix,
  ShieldCheck,
  Sparkle,
  UserFocus,
} from "@phosphor-icons/react";
import type { Dict } from "@/content/en";

const iconSets = {
  automation: [EnvelopeSimple, ShieldCheck, Database, BellRinging],
  ai: [FileText, Sparkle, UserFocus, CheckCircle],
  web: [Browser, CursorClick, GearSix, Database],
};

export function ProcessInsert({ visual }: { visual: Dict["engagement"]["visual"] }) {
  const [active, setActive] = useState(0);
  const scenario = visual.scenarios[active];
  const icons = iconSets[scenario.id as keyof typeof iconSets] ?? iconSets.automation;

  return (
    <div className="flex h-full flex-col bg-paper lg:min-h-[38rem]" data-media-slot="interactive-process">
      <div className="border-b border-rule px-5 py-5 md:px-7">
        <div className="flex items-center justify-between gap-4">
          <p className="marker-quiet text-pe-deep">{visual.label}</p>
          <p className="hidden text-xs text-ink-dim sm:block">{visual.instruction}</p>
        </div>

        <div className="mt-5 grid grid-cols-[1.3fr_1fr_.8fr] gap-1 sm:grid-cols-3" role="tablist" aria-label={visual.switchLabel}>
          {visual.scenarios.map((item, index) => {
            const selected = index === active;
            return (
              <button
                key={item.id}
                id={`workflow-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`workflow-panel-${item.id}`}
                onClick={() => setActive(index)}
                className={`min-w-0 rounded-sm px-1 py-3 text-xs font-semibold transition-colors duration-200 sm:px-3 sm:text-sm ${
                  selected ? "bg-ink text-paper" : "bg-paper-2 text-ink-dim hover:bg-pe-2 hover:text-ink"
                }`}
              >
                <span className="block whitespace-nowrap">{item.tab}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        key={scenario.id}
        id={`workflow-panel-${scenario.id}`}
        role="tabpanel"
        aria-labelledby={`workflow-tab-${scenario.id}`}
        className="process-insert-enter flex flex-1 flex-col px-5 py-6 md:px-7 md:py-7"
      >
        <div>
          <p className="text-sm font-semibold text-pe-deep">{scenario.context}</p>
          <h3
            className="mt-2 max-w-[22ch] text-2xl leading-tight tracking-[-0.03em] text-ink md:text-3xl"
            style={{ fontStretch: "90%", fontWeight: 680 }}
          >
            {scenario.title}
          </h3>
        </div>

        <div className="relative mt-7 flex-1">
          <div aria-hidden className="absolute bottom-6 left-[23px] top-6 w-px bg-rule-strong md:hidden" />
          <div aria-hidden className="workflow-line-y absolute bottom-6 left-[22px] top-6 w-[3px] origin-top bg-pe-deep md:hidden" />
          <div aria-hidden className="absolute left-[12.5%] right-[12.5%] top-6 hidden h-px bg-rule-strong md:block" />
          <div aria-hidden className="workflow-line-x absolute left-[12.5%] right-[12.5%] top-[23px] hidden h-[3px] origin-left bg-pe-deep md:block" />

          <ol className="relative grid gap-0 md:grid-cols-4">
            {scenario.nodes.map((node, index) => {
              const Icon = icons[index] ?? GearSix;
              return (
                <li key={node.title} className="relative z-[1] grid grid-cols-[3rem_1fr] gap-4 py-4 first:pt-0 last:pb-0 md:block md:px-2 md:py-0 md:text-center">
                  <div
                    className="workflow-node relative isolate flex size-12 items-center justify-center overflow-hidden rounded-full border border-rule-strong bg-paper text-ink md:mx-auto"
                    style={{ "--workflow-delay": `${index * 720}ms` } as CSSProperties}
                  >
                    <Icon className="relative z-[1] size-5" weight="duotone" aria-hidden />
                  </div>
                  <div className="min-w-0 md:mt-5">
                    <h4 className="text-base leading-tight text-ink" style={{ fontStretch: "92%", fontWeight: 650 }}>
                      {node.title}
                    </h4>
                    <p className="mt-1 text-sm leading-snug text-ink-dim">{node.detail}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <dl className="mt-8 grid border-t border-rule md:grid-cols-2">
          <div className="py-5 md:pr-5">
            <dt className="marker-quiet">{visual.systemsLabel}</dt>
            <dd className="mt-3 text-sm leading-relaxed text-ink-dim">{scenario.systems}</dd>
          </div>
          <div className="border-t border-rule py-5 md:border-l md:border-t-0 md:pl-5">
            <dt className="marker-quiet text-pe-deep">{visual.outcomeLabel}</dt>
            <dd className="mt-3 text-sm font-semibold leading-relaxed text-ink">{scenario.outcome}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
