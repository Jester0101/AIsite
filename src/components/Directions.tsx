"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle,
} from "@phosphor-icons/react";
import type { Dict } from "@/content/en";
import type { Locale } from "@/lib/i18n";
import { directionService, localePath } from "@/lib/routes";
import { Section } from "./ui";
import { DirectionVisual } from "./directions/DirectionVisual";

export function Directions({
  directions,
  cta,
  locale,
}: {
  directions: Dict["directions"];
  cta: string;
  locale: Locale;
}) {
  const [active, setActive] = useState(0);
  const current = directions.items[active];

  return (
    <Section
      id="directions"
      designation={directions.designation}
      title={directions.title}
      lead={directions.lead}
      ground="paper"
      showDesignation
    >
      <div className="border-b border-rule">
        <div
          role="group"
          aria-label={directions.switchLabel}
          className="flex gap-1 overflow-x-auto pb-3"
        >
          {directions.items.map((item, index) => {
            const selected = index === active;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setActive(index)}
                className={`group relative min-w-fit rounded-sm px-4 py-3 text-left text-base transition-colors duration-200 ease-out sm:flex-1 sm:text-center ${
                  selected ? "bg-ink text-paper" : "text-ink-dim hover:bg-paper-2 hover:text-ink"
                }`}
              >
                <span
                  className="whitespace-nowrap"
                  style={{ fontStretch: "94%", fontWeight: selected ? 700 : 500 }}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

      </div>

      <div key={current.id} className="mt-8 grid min-w-0 gap-9 lg:grid-cols-[minmax(0,0.82fr)_minmax(30rem,1.18fr)] lg:items-start lg:gap-14">
        <div className="step-in pt-2">
          <p className="text-sm font-semibold text-pe-deep">{current.name}</p>
          <h3
            className="mt-4 max-w-[18ch] text-balance text-3xl leading-[1.04] tracking-[-0.03em] text-ink md:text-4xl"
            style={{ fontStretch: "90%", fontWeight: 650 }}
          >
            {current.headline}
          </h3>
          <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-ink-dim md:text-lg">
            {current.summary}
          </p>
          <Link href={localePath(locale, `/services/${directionService[current.id]}`)} className="group mt-7 inline-flex items-center gap-2 text-base font-semibold text-ink no-underline hover:text-pe-deep">
            {cta}
            <ArrowRight className="size-[18px] transition-transform duration-200 group-hover:translate-x-1" weight="bold" />
          </Link>
        </div>

        <div className="step-in" style={{ animationDelay: "90ms" }}>
          <DirectionVisual item={current} />
        </div>

        <div className="step-in grid gap-8 lg:col-span-2 lg:grid-cols-2 lg:gap-14" style={{ animationDelay: "150ms" }}>
            <div>
              <span className="marker-quiet">{directions.includesLabel}</span>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {current.includes.map((entry) => (
                  <li
                    key={entry}
                    className="flex items-start gap-3 border-t border-rule py-4 text-sm leading-relaxed text-ink-dim"
                  >
                    <Check className="mt-0.5 size-[17px] shrink-0 text-pe-deep" weight="bold" />
                    {entry}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="marker-quiet">{directions.deliverLabel}</span>
              <ul className="mt-4 grid gap-3">
                {current.deliverables.map((entry) => (
                  <li
                    key={entry}
                    className="flex items-start gap-3 border-b border-rule pb-3 text-sm leading-relaxed text-ink"
                  >
                    <CheckCircle className="mt-0.5 size-[18px] shrink-0 text-pe-deep" weight="fill" />
                    {entry}
                  </li>
                ))}
              </ul>
            </div>
        </div>
      </div>
    </Section>
  );
}
