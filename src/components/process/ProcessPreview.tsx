import Link from "next/link";
import { ArrowRight, CheckCircle, Key, Stack } from "@phosphor-icons/react/dist/ssr";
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

export function ProcessPreview({ process, locale, action }: { process: PagesContent["process"]; locale: Locale; action: string }) {
  const phases = process.phases.map((phase, index) => {
    const span = phaseSpans[index];
    const stageStart = phaseStarts[index];
    const stageEnd = stageStart + span;
    const stages = process.stages.slice(stageStart, stageEnd);
    return {
      id: stages[0].id,
      range: span === 1 ? String(stageEnd).padStart(2, "0") : `${String(stageStart + 1).padStart(2, "0")}-${String(stageEnd).padStart(2, "0")}`,
      title: phaseName(phase),
      action: stages.map((stage) => stage.note).join(". "),
      result: stages.at(-1)?.deliverable ?? "",
    };
  });

  return (
    <section id="process-preview" aria-labelledby="process-preview-title" className="scroll-mt-20 border-b border-rule bg-paper text-ink">
      <div className="mx-auto w-full max-w-[1240px] px-4 py-16 sm:px-8 md:py-24">
        <Reveal className="max-w-[880px]">
          <Marker tone="pe">{process.preview.marker}</Marker>
          <h2 id="process-preview-title" className="mt-6 max-w-[19ch] text-balance text-4xl leading-[0.96] tracking-[-0.045em] sm:text-5xl md:text-6xl" style={{ fontStretch: "88%", fontWeight: 680 }}>
            {process.preview.title}
          </h2>
          <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-ink-dim md:text-xl">{process.preview.lead}</p>
        </Reveal>

        <Reveal delay={120} className="mt-12 md:mt-16">
          <div className="overflow-hidden rounded-md border border-rule-strong bg-paper-2">
            <div className="grid border-b border-rule-strong md:grid-cols-[1fr_auto_1fr] md:items-center">
              <div className="flex min-h-28 items-start gap-4 p-5 md:items-center md:px-7">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-paper text-ink"><Stack className="size-5" weight="duotone" /></span>
                <div>
                  <p className="marker-quiet">{process.preview.inputLabel}</p>
                  <p className="mt-2 max-w-[28ch] text-lg font-semibold leading-snug">{process.preview.input}</p>
                </div>
              </div>

              <div className="hidden items-center gap-3 px-4 text-pe-deep md:flex" aria-hidden>
                <span className="h-px w-10 bg-pe-deep" />
                <ArrowRight className="size-5" weight="bold" />
                <span className="h-px w-10 bg-pe-deep" />
              </div>

              <div className="flex min-h-28 items-start gap-4 border-t border-rule-strong bg-pe-2 p-5 md:items-center md:justify-end md:border-l md:border-t-0 md:px-7">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-pe text-ink"><Key className="size-5" weight="duotone" /></span>
                <div className="md:text-right">
                  <p className="marker-quiet text-pe-deep">{process.preview.outputLabel}</p>
                  <p className="mt-2 max-w-[28ch] text-lg font-semibold leading-snug">{process.preview.output}</p>
                </div>
              </div>
            </div>

            <div className="process-preview-route relative">
              <span className="process-preview-conductor absolute left-0 top-[35px] hidden h-[3px] w-full origin-left bg-pe-deep md:block" aria-hidden />
              <ol className="grid md:grid-cols-4">
                {phases.map((phase) => (
                  <li key={phase.id} className="process-preview-step relative grid grid-cols-[2.5rem_1fr] gap-x-4 border-b border-rule-strong p-5 last:border-b-0 md:block md:min-h-[330px] md:border-b-0 md:border-r md:px-6 md:pb-7 md:pt-5 md:last:border-r-0">
                    <div className="relative z-10 flex size-10 items-center justify-center rounded-full border-2 border-pe-deep bg-paper-2 font-tag text-[10px] font-semibold text-pe-deep md:mb-8">
                      {phase.range}
                    </div>
                    <div>
                      <h3 className="max-w-[15ch] text-2xl leading-[1.02] tracking-[-0.035em] md:min-h-[3.2rem]" style={{ fontStretch: "90%", fontWeight: 680 }}>{phase.title}</h3>
                      <div className="mt-6">
                        <p className="marker-quiet">{process.preview.phaseAction}</p>
                        <p className="mt-3 max-w-[30ch] text-sm leading-relaxed text-ink-dim">{phase.action}</p>
                      </div>
                      <div className="mt-6 flex items-start gap-2 border-t border-rule-strong pt-4 text-sm font-semibold leading-relaxed text-ink">
                        <CheckCircle className="mt-0.5 size-[18px] shrink-0 text-pe-deep" weight="fill" />
                        <div>
                          <span className="marker-quiet text-pe-deep">{process.preview.phaseResult}</span>
                          <p className="mt-2">{phase.result}</p>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-col gap-5 border-t border-rule-strong bg-paper px-5 py-5 md:flex-row md:items-center md:justify-between md:px-7">
              <p className="max-w-[60ch] text-sm leading-relaxed text-ink-dim">{process.closing}</p>
              <Link href={localePath(locale, "/process")} aria-label={action} className="group inline-flex shrink-0 items-center gap-2 self-start text-base font-semibold text-ink no-underline md:self-auto">
                {action}
                <span className="flex size-9 items-center justify-center rounded-full bg-pe transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"><ArrowRight className="size-[18px]" weight="bold" /></span>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
