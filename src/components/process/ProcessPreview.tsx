import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import type { PagesContent } from "@/content/pages";
import type { Locale } from "@/lib/i18n";
import { localePath } from "@/lib/routes";
import { Marker } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

const phaseSpans = [2, 1, 2, 2] as const;
const phaseStarts = [0, 2, 3, 5] as const;

function phaseName(phase: string) {
  return phase.includes(" / ") ? phase.split(" / ").slice(1).join(" / ") : phase;
}

/**
 * The run: where the work enters, the four phases it passes through, and what
 * is left in the client's hands at the other end.
 *
 * This was four equal cards, each with a circled number, a green tick and a
 * promise — the card grid the rest of the page had already stopped using, and
 * the ticks the directions had already dropped. Worse, the three blocks
 * inside each card began at a different height in every column, because each
 * phase's copy is a different length. A section whose entire claim is "the
 * route stays legible" was the least aligned thing on the page.
 *
 * Now the phases share one grid: three rows across all four columns, so every
 * "what changes" and every "you receive" sits on the same line no matter what
 * a translation does to the copy. The terminals at either end are the same
 * ones used everywhere else — a tag, a lamp, and the plain fact.
 */
export function ProcessPreview({
  process,
  locale,
  action,
}: {
  process: PagesContent["process"];
  locale: Locale;
  action: string;
}) {
  const phases = process.phases.map((phase, index) => {
    const span = phaseSpans[index];
    const stageStart = phaseStarts[index];
    const stageEnd = stageStart + span;
    const stages = process.stages.slice(stageStart, stageEnd);
    return {
      id: stages[0].id,
      range:
        span === 1
          ? String(stageEnd).padStart(2, "0")
          : `${String(stageStart + 1).padStart(2, "0")}-${String(stageEnd).padStart(2, "0")}`,
      title: phaseName(phase),
      action: stages.map((stage) => stage.note).join(". "),
      result: stages.at(-1)?.deliverable ?? "",
    };
  });

  return (
    <section
      id="process-preview"
      aria-labelledby="process-preview-title"
      className="scroll-mt-20 border-b border-rule bg-paper text-ink"
    >
      <div className="mx-auto w-full max-w-[1240px] px-4 py-14 sm:px-8 md:py-24">
        <Reveal className="max-w-[880px]">
          <Marker tone="pe">{process.preview.marker}</Marker>
          <h2
            id="process-preview-title"
            className="mt-5 max-w-[19ch] text-balance text-[2rem] leading-[0.98] tracking-[-0.04em] sm:text-5xl md:mt-6 md:text-6xl md:leading-[0.96] md:tracking-[-0.045em]"
            style={{ fontStretch: "88%", fontWeight: 680 }}
          >
            {process.preview.title}
          </h2>
          <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-ink-dim md:mt-6 md:text-xl">
            {process.preview.lead}
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-8 md:mt-16">
          <div className="overflow-hidden rounded-md border border-rule-strong bg-paper-2">
            {/* the two ends of the run, stated as terminals rather than icons in tiles */}
            <div className="grid border-b border-rule-strong sm:grid-cols-2">
              <div className="flex items-baseline gap-3 px-5 py-4 md:px-7 md:py-5">
                <span aria-hidden className="mt-[7px] size-[9px] shrink-0 rounded-full bg-rule-strong" />
                <div className="min-w-0">
                  <p className="marker-quiet">{process.preview.inputLabel}</p>
                  <p className="mt-1.5 max-w-[30ch] text-base leading-snug text-ink-dim md:text-lg">
                    {process.preview.input}
                  </p>
                </div>
              </div>

              <div className="flex items-baseline gap-3 border-t border-rule-strong bg-pe-2 px-5 py-4 sm:border-l sm:border-t-0 md:px-7 md:py-5">
                <span aria-hidden className="lamp-on mt-[7px] size-[9px] shrink-0 rounded-full bg-pe-deep text-pe-deep" />
                <div className="min-w-0">
                  <p className="marker-quiet text-pe-deep">{process.preview.outputLabel}</p>
                  <p className="mt-1.5 max-w-[30ch] text-base font-semibold leading-snug text-ink md:text-lg">
                    {process.preview.output}
                  </p>
                </div>
              </div>
            </div>

            <ol className="relative grid bg-paper-2 md:grid-cols-4 md:gap-x-0">
              {/* the conductor, sitting on the row the tags share */}
              <span
                aria-hidden
                className="process-preview-conductor absolute left-0 top-[26px] hidden h-px w-full bg-rule-strong md:block"
              />

              {phases.map((phase, index) => (
                <li
                  key={phase.id}
                  className="run-phase border-b border-rule-strong last:border-b-0 md:border-b-0"
                  style={{ "--col": index + 1 } as CSSProperties}
                >
                  <div className="run-node relative flex items-center gap-3 border-rule px-5 pt-5 md:border-l md:px-6 md:pt-5 md:[&:not(:first-child)]:border-l">
                    <span className="relative z-10 bg-paper-2 pr-2">
                      <Marker tone="pe">{phase.range}</Marker>
                    </span>
                    <h3
                      className="min-w-0 text-xl leading-[1.06] tracking-[-0.03em] md:hidden"
                      style={{ fontStretch: "90%", fontWeight: 680 }}
                    >
                      {phase.title}
                    </h3>
                  </div>

                  <div className="run-change border-rule px-5 pb-1 pt-4 md:border-l md:px-6 md:pt-6">
                    <h3
                      className="hidden max-w-[15ch] text-2xl leading-[1.02] tracking-[-0.035em] md:block"
                      style={{ fontStretch: "90%", fontWeight: 680 }}
                    >
                      {phase.title}
                    </h3>
                    <p className="marker-quiet mt-0 md:mt-6">{process.preview.phaseAction}</p>
                    <p className="mt-2 max-w-[32ch] text-sm leading-relaxed text-ink-dim md:mt-3">
                      {phase.action}
                    </p>
                  </div>

                  <div className="run-result border-rule px-5 pb-6 pt-4 md:border-l md:px-6 md:pb-7 md:pt-5">
                    <div className="flex items-baseline gap-3 border-t border-rule pt-4">
                      <span
                        aria-hidden
                        className="lamp-on mt-[6px] size-[9px] shrink-0 rounded-full bg-pe-deep text-pe-deep"
                      />
                      <div className="min-w-0">
                        <p className="marker-quiet text-pe-deep">{process.preview.phaseResult}</p>
                        <p className="mt-2 text-sm font-semibold leading-relaxed text-ink">{phase.result}</p>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ol>

            <div className="flex flex-col gap-4 border-t border-rule-strong bg-paper px-5 py-5 md:flex-row md:items-center md:justify-between md:px-7">
              <p className="max-w-[60ch] text-sm leading-relaxed text-ink-dim">{process.closing}</p>
              <Link
                href={localePath(locale, "/process")}
                aria-label={action}
                className="press group inline-flex shrink-0 items-center gap-2 self-start text-base font-semibold text-ink no-underline md:self-auto"
              >
                {action}
                <span className="flex size-9 items-center justify-center rounded-full bg-pe transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none">
                  <ArrowRight className="size-[18px]" weight="bold" />
                </span>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
