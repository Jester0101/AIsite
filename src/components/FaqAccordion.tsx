"use client";

import { useId, useState } from "react";
import { CaretDown } from "@phosphor-icons/react";
import type { Dict } from "@/content/en";
import { Reveal } from "./Reveal";

/** No answer open. A reader who closes the last one is allowed to see none. */
const NONE = -1;

/**
 * The answers used to sit in native `<details name="faq-objections">`, where
 * the caret animated politely and the answer itself appeared and vanished
 * instantly — and closing one to open another snapped both.
 *
 * The obvious modern fix, transitioning `::details-content`, is inert in the
 * browsers this was checked against: the rules apply and the element opens,
 * but no transition is ever created (`transitionrun` never fires and
 * `getAnimations()` stays empty). So this uses the grammar the friction strip
 * on the home page already proves: rows from `0fr` to `1fr`, which animates
 * in both directions and lets the panel open to whatever a translation needs
 * instead of a max-height picked on the canvas.
 */
export function FaqAccordion({ items }: { items: Dict["faq"]["items"] }) {
  const [open, setOpen] = useState(0);
  const panelId = useId();

  return (
    <div className="overflow-hidden rounded-md border border-rule-strong bg-paper">
      {items.map((item, index) => {
        const isOpen = index === open;
        const rowId = `${panelId}-${index}`;

        return (
          <Reveal key={item.q} delay={index * 35} className="border-b border-rule last:border-b-0">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={rowId}
                onClick={() => setOpen(isOpen ? NONE : index)}
                className="press press-row flex w-full min-h-20 cursor-pointer items-start justify-between gap-5 px-5 py-6 text-left text-lg text-ink hover:text-pe-deep md:px-7"
              >
                <span className="max-w-[38ch]" style={{ fontStretch: "92%", fontWeight: 650 }}>
                  {item.q}
                </span>
                <span
                  className={`grid size-8 shrink-0 place-items-center rounded-full border transition-colors duration-200 ${
                    isOpen ? "border-pe-deep bg-pe" : "border-rule-strong"
                  }`}
                >
                  <CaretDown
                    className="size-[17px] transition-transform duration-300 ease-[var(--ease-out)]"
                    style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                    weight="bold"
                    aria-hidden
                  />
                </span>
              </button>
            </h3>

            <div
              id={rowId}
              role="region"
              aria-hidden={!isOpen}
              className="grid overflow-hidden transition-[grid-template-rows,opacity] duration-[320ms] ease-[var(--ease-out)] motion-reduce:transition-none"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr", opacity: isOpen ? 1 : 0 }}
            >
              <div className="min-h-0">
                <p className="max-w-[58ch] px-5 pb-7 pr-14 text-base leading-relaxed text-ink-dim md:px-7 md:pr-20">
                  {item.a}
                </p>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
