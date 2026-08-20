"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Wrench } from "@phosphor-icons/react";
import type { PagesContent, ServicePage } from "@/content/pages";
import type { Locale } from "@/lib/i18n";
import { localePath } from "@/lib/routes";

/** Long enough to see the answer land, short enough not to feel like a wait. */
const ADVANCE_MS = 260;

/** ~31fps for the counter. Digits change far slower than the frame rate. */
const STEP_MS = 32;

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * The payoff counts up once. It is the only moment on the site where a number
 * performs, and it earns it: the reader built that number themselves.
 */
function useCountUp(target: number, active: boolean) {
  const [progress, setProgress] = useState(0);

  /*
    Timers, not requestAnimationFrame. A background tab never paints, so rAF
    never fires there and the headline would sit at zero — a wrong number, not
    a missing animation. Timers are throttled in the background but they do
    run, so the final value always lands. Every path goes through the same
    loop, including the one that does not animate: a zero duration finishes on
    the first tick, which keeps the reduced-motion branch out of the effect
    body and lets the server and the first client paint agree.
  */
  useEffect(() => {
    const duration = active && !reducedMotion() ? 900 : 0;
    const started = performance.now();
    let timer = 0;

    const tick = () => {
      const t = duration === 0 ? 1 : Math.min(1, (performance.now() - started) / duration);
      setProgress(1 - Math.pow(1 - t, 3));
      if (t < 1) timer = window.setTimeout(tick, STEP_MS);
    };

    timer = window.setTimeout(tick, 0);
    return () => window.clearTimeout(timer);
  }, [target, active]);

  return Math.round(target * progress);
}

/** One answer on a question screen: a terminal you land the work on. */
function Option({
  label,
  index,
  chosen,
  onPick,
}: {
  label: string;
  index: number;
  chosen: boolean;
  onPick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onPick}
      aria-pressed={chosen}
      className={`group grid w-full cursor-pointer grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-md border p-4 text-left transition-[background-color,border-color,transform] duration-200 hover:-translate-y-0.5 md:gap-5 md:p-5 ${
        chosen ? "border-ink bg-pe" : "border-rule bg-paper hover:border-ink hover:bg-pe-2"
      }`}
    >
      <span
        className={`flex size-9 shrink-0 items-center justify-center rounded-full border font-tag text-[11px] font-semibold ${
          chosen ? "border-ink bg-ink text-paper" : "border-rule-strong bg-paper-2 text-ink-dim"
        }`}
      >
        {String.fromCharCode(65 + index)}
      </span>
      <span className="text-base leading-snug text-ink md:text-lg" style={{ fontStretch: "94%", fontWeight: 600 }}>
        {label}
      </span>
      <ArrowRight
        weight="bold"
        aria-hidden
        className="size-4 shrink-0 text-ink-dim transition-transform duration-200 group-hover:translate-x-1"
      />
    </button>
  );
}

/**
 * A commissioning run, not a checklist. One route is tested per screen, the
 * answers are the reader's own, and the closing number is their arithmetic
 * printed in full — the site never asserts a figure it did not derive here.
 */
export function BusinessDiagnostic({
  content,
  labels,
  services,
  locale,
}: {
  content: PagesContent["questions"];
  labels: PagesContent["common"];
  services: ServicePage[];
  locale: Locale;
}) {
  const routes = content.problems.length;
  const STEP_PEOPLE = routes;
  const STEP_DURATION = routes + 1;
  const STEP_RESULT = routes + 2;
  const totalQuestions = routes + 2;

  const [step, setStep] = useState(0);
  const [frequency, setFrequency] = useState<(number | null)[]>(() => content.problems.map(() => null));
  const [people, setPeople] = useState<number | null>(null);
  const [duration, setDuration] = useState<number | null>(null);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Keyboard and screen-reader users must land on the new question, not be
  // left on a button that no longer exists.
  useEffect(() => {
    if (moved.current) headingRef.current?.focus();
  }, [step]);

  const go = useCallback((next: number) => {
    moved.current = true;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStep(next), reducedMotion() ? 0 : ADVANCE_MS);
  }, []);

  const events = frequency.reduce<number>((sum, value) => sum + (value ?? 0), 0);
  const broken = content.problems.filter((_, index) => (frequency[index] ?? 0) > 0);

  const answerFrequency = (index: number, perMonth: number) => {
    const updated = [...frequency];
    updated[index] = perMonth;
    setFrequency(updated);

    if (index < routes - 1) {
      go(index + 1);
      return;
    }
    // Every route intact: there is nothing to multiply, so do not pretend to ask.
    const total = updated.reduce<number>((sum, value) => sum + (value ?? 0), 0);
    go(total === 0 ? STEP_RESULT : STEP_PEOPLE);
  };

  const back = () => {
    moved.current = true;
    window.clearTimeout(timer.current);
    if (step === STEP_RESULT) {
      setStep(events === 0 ? routes - 1 : STEP_DURATION);
      return;
    }
    setStep(Math.max(0, step - 1));
  };

  const restart = () => {
    moved.current = true;
    window.clearTimeout(timer.current);
    setFrequency(content.problems.map(() => null));
    setPeople(null);
    setDuration(null);
    setStep(0);
  };

  const hours = events * (people ?? 0) * (duration ?? 0);
  const shown = useCountUp(Math.round(hours), step === STEP_RESULT);

  const shell = "mx-auto w-full max-w-[860px]";

  if (step === STEP_RESULT) {
    return (
      <div className={shell}>
        <div className="flex items-center justify-between gap-4">
          <span className="marker marker-pe">{content.result.marker}</span>
          <button type="button" onClick={back} className="flex cursor-pointer items-center gap-2 font-tag text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-dim transition-colors hover:text-ink">
            <ArrowLeft weight="bold" aria-hidden className="size-4" />
            {content.back}
          </button>
        </div>

        {events === 0 ? (
          <div className="step-in mt-8">
            <h2 ref={headingRef} tabIndex={-1} className="max-w-[22ch] text-balance text-3xl leading-[1.02] tracking-[-0.035em] text-ink outline-none md:text-[42px]" style={{ fontStretch: "88%", fontWeight: 660 }}>
              {content.result.none}
            </h2>
            <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-ink-dim md:text-lg">{content.result.noneLead}</p>
          </div>
        ) : (
          <>
            <div className="step-in mt-8 rounded-md border border-rule-strong bg-paper p-6 md:p-9">
              <h2 ref={headingRef} tabIndex={-1} aria-live="polite" className="flex flex-wrap items-baseline gap-x-4 gap-y-1 outline-none">
                <span className="font-tag text-[64px] leading-[0.85] tracking-[-0.05em] text-ink md:text-[104px]">{shown}</span>
                <span className="text-xl leading-tight text-ink-dim md:text-2xl" style={{ fontStretch: "92%", fontWeight: 650 }}>
                  {content.result.unit}
                </span>
              </h2>
              <p className="mt-6 max-w-[56ch] text-base leading-relaxed text-ink-dim">{content.result.lead}</p>

              {/* the arithmetic, printed: the claim is only as good as its factors */}
              <div className="mt-7 border-t border-rule pt-5">
                <span className="marker-quiet">{content.result.formula}</span>
                <dl className="mt-4 grid gap-3 sm:grid-cols-3">
                  {[
                    { value: events, label: content.result.factorEvents },
                    { value: people ?? 0, label: people === 1 ? content.result.factorPeopleOne : content.result.factorPeople },
                    { value: duration ?? 0, label: duration === 1 ? content.result.factorHoursOne : content.result.factorHours },
                  ].map((factor) => (
                    <div key={factor.label} className="rounded-sm border border-rule bg-paper-2 p-4">
                      <dt className="font-tag text-2xl leading-none text-pe-deep">{factor.value}</dt>
                      <dd className="mt-2 text-sm leading-snug text-ink-dim">{factor.label}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 max-w-[64ch] text-sm leading-relaxed text-ink-dim">{content.result.honesty}</p>
              </div>
            </div>

            <div className="step-in mt-9" style={{ animationDelay: "90ms" }}>
              <span className="marker-quiet">{content.result.routes}</span>
              <div className="mt-4 grid gap-4">
                {broken.map((problem) => (
                  <article key={problem.id} className="rounded-md border border-rule bg-paper p-5 md:p-6">
                    <span className="marker marker-pe">{services.find((service) => service.slug === problem.service)?.label}</span>
                    <h3 className="mt-4 text-xl leading-tight text-ink" style={{ fontStretch: "92%", fontWeight: 650 }}>{problem.title}</h3>
                    <dl className="mt-5 grid gap-4 text-sm">
                      <div className="border-t border-rule pt-3"><dt className="marker-quiet">{content.impact}</dt><dd className="mt-2 leading-relaxed text-ink-dim">{problem.impact}</dd></div>
                      <div className="border-t border-rule pt-3"><dt className="marker-quiet">{content.inspect}</dt><dd className="mt-2 leading-relaxed text-ink-dim">{problem.inspect}</dd></div>
                      <div className="border-t border-rule pt-3"><dt className="marker-quiet">{content.fix}</dt><dd className="mt-2 flex gap-2 leading-relaxed text-ink"><Wrench className="mt-0.5 size-4 shrink-0 text-pe-deep" weight="duotone" aria-hidden />{problem.fix}</dd></div>
                    </dl>
                    <Link href={localePath(locale, `/services/${problem.service}`)} className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink no-underline hover:text-pe-deep">
                      {labels.viewService}
                      <ArrowRight weight="bold" aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </>
        )}

        <div className="mt-9 flex flex-wrap items-center gap-3 border-t border-rule pt-6">
          <Link href={localePath(locale, "/contact")} className="group inline-flex items-center gap-3 rounded-sm bg-ink px-5 py-3.5 text-base font-semibold text-paper no-underline transition-colors duration-200 hover:bg-pe hover:text-ink">
            {events === 0 ? content.result.noneAction : content.result.action}
            <ArrowRight weight="bold" aria-hidden className="size-[18px] transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
          <button type="button" onClick={restart} className="cursor-pointer px-3 py-3.5 text-base font-semibold text-ink-dim transition-colors hover:text-ink">
            {content.result.reset}
          </button>
        </div>
      </div>
    );
  }

  const isPeople = step === STEP_PEOPLE;
  const isDuration = step === STEP_DURATION;
  const problem = !isPeople && !isDuration ? content.problems[step] : null;

  const prompt = problem ? problem.prompt : isPeople ? content.people.prompt : content.duration.prompt;
  const note = problem ? null : isPeople ? content.people.note : content.duration.note;

  const options = problem
    ? content.scale.map((option) => ({ label: option.label, chosen: frequency[step] === option.perMonth, pick: () => answerFrequency(step, option.perMonth) }))
    : isPeople
      ? content.people.options.map((option) => ({ label: option.label, chosen: people === option.factor, pick: () => { setPeople(option.factor); go(STEP_DURATION); } }))
      : content.duration.options.map((option) => ({ label: option.label, chosen: duration === option.hours, pick: () => { setDuration(option.hours); go(STEP_RESULT); } }));

  return (
    <div className={shell}>
      <div className="flex items-center justify-between gap-4">
        <span className="marker-quiet" aria-live="polite">
          {content.progress} {step + 1} / {totalQuestions}
        </span>
        {step > 0 ? (
          <button type="button" onClick={back} className="flex cursor-pointer items-center gap-2 font-tag text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-dim transition-colors hover:text-ink">
            <ArrowLeft weight="bold" aria-hidden className="size-4" />
            {content.back}
          </button>
        ) : null}
      </div>

      {/* the rail: one tick per route still to be tested */}
      <div aria-hidden className="mt-4 flex gap-1">
        {Array.from({ length: totalQuestions }, (_, index) => (
          <span
            key={index}
            className={`h-[3px] flex-1 rounded-full transition-colors duration-300 ${
              index < step ? "bg-ink" : index === step ? "bg-pe-deep" : "bg-rule"
            }`}
          />
        ))}
      </div>

      <h2
        ref={headingRef}
        tabIndex={-1}
        key={step}
        className="step-in mt-8 max-w-[24ch] text-balance text-2xl leading-[1.06] tracking-[-0.03em] text-ink outline-none sm:text-3xl md:text-[40px]"
        style={{ fontStretch: "88%", fontWeight: 660 }}
      >
        {prompt}
      </h2>
      {note ? <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-ink-dim">{note}</p> : null}

      <div className="mt-8 grid gap-3">
        {options.map((option, index) => (
          <Option key={option.label} label={option.label} index={index} chosen={option.chosen} onPick={option.pick} />
        ))}
      </div>
    </div>
  );
}
