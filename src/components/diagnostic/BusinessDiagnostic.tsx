"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Wrench } from "@phosphor-icons/react";
import type { DiagnosticContent } from "@/content/diagnostic";
import { CLOSE_RATE, WORKING_DAYS, combinedShare } from "@/content/diagnostic";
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
 * performs, and it earns it: the reader built that number themselves. The
 * money figure beside it stays still — two numbers competing for the same
 * moment would make both feel staged.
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
  note,
  index,
  chosen,
  onPick,
}: {
  label: string;
  note?: string;
  index: number;
  chosen: boolean;
  onPick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onPick}
      aria-pressed={chosen}
      className={`press press-row group grid w-full cursor-pointer grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-md border p-4 text-left md:gap-5 md:p-5 ${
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
      <span className="min-w-0">
        <span className="block text-base leading-snug text-ink md:text-lg" style={{ fontStretch: "94%", fontWeight: 600 }}>
          {label}
        </span>
        {note ? <span className="mt-1 block text-sm leading-snug text-ink-dim">{note}</span> : null}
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
 * A commissioning run, not a checklist.
 *
 * The reader picks their trade first, so every following question can be
 * asked in their own vocabulary, and each answer is an observable fact rather
 * than an estimate. The closing figure is their arithmetic printed in full —
 * the site never asserts a number it did not derive here, and it takes the
 * low end of every assumption on purpose.
 */
export function BusinessDiagnostic({
  content,
  labels,
  services,
  locale,
  preset,
}: {
  content: DiagnosticContent;
  labels: PagesContent["common"];
  services: ServicePage[];
  locale: Locale;
  /** Branch id from `?b=`, so an outreach link opens in the reader's trade. */
  preset?: string;
}) {
  const presetIndex = content.branches.findIndex((branch) => branch.id === preset);
  const hasPreset = presetIndex >= 0;

  const [branchIndex, setBranchIndex] = useState<number | null>(hasPreset ? presetIndex : null);
  const [step, setStep] = useState(hasPreset ? 1 : 0);
  const [shares, setShares] = useState<(number | null)[]>([]);
  const [perDay, setPerDay] = useState<number | null>(null);
  const [amount, setAmount] = useState<number | null>(null);

  const branch = branchIndex === null ? null : content.branches[branchIndex];
  const leaks = branch?.leaks ?? [];

  const STEP_VOLUME = leaks.length + 1;
  const STEP_VALUE = leaks.length + 2;
  const STEP_RESULT = leaks.length + 3;
  const totalQuestions = leaks.length + 3;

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

  const chooseBranch = (index: number) => {
    setBranchIndex(index);
    setShares(content.branches[index].leaks.map(() => null));
    setPerDay(null);
    setAmount(null);
    go(1);
  };

  const answerLeak = (index: number, share: number) => {
    const updated = [...shares];
    updated[index] = share;
    setShares(updated);

    if (index < leaks.length - 1) {
      go(index + 2);
      return;
    }
    // Nothing leaking: there is nothing to multiply, so do not pretend to ask.
    const leaking = updated.some((value) => (value ?? 0) > 0);
    go(leaking ? STEP_VOLUME : STEP_RESULT);
  };

  const broken = leaks.filter((_, index) => (shares[index] ?? 0) > 0);
  // Answers that lose nothing contribute a factor of 1, so the whole set can be combined as it stands.
  const share = combinedShare(shares.map((value) => value ?? 0));

  const monthlyEnquiries = (perDay ?? 0) * WORKING_DAYS;
  const lost = Math.round(monthlyEnquiries * share);
  const money = Math.round(lost * CLOSE_RATE * (amount ?? 0));

  const currency = useMemo(
    () =>
      new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-GB", {
        style: "currency",
        currency: "EUR",
        maximumFractionDigits: 0,
      }),
    [locale],
  );

  const shown = useCountUp(lost, step === STEP_RESULT);

  const back = () => {
    moved.current = true;
    window.clearTimeout(timer.current);
    if (step === STEP_RESULT) {
      setStep(broken.length === 0 ? leaks.length : STEP_VALUE);
      return;
    }
    // Step 1 is the first leak; stepping back from it returns to the branch
    // picker, unless the branch came from the link the reader followed.
    if (step === 1 && hasPreset) return;
    setStep(Math.max(0, step - 1));
  };

  const restart = () => {
    moved.current = true;
    window.clearTimeout(timer.current);
    setShares(leaks.map(() => null));
    setPerDay(null);
    setAmount(null);
    setStep(hasPreset ? 1 : 0);
    if (!hasPreset) setBranchIndex(null);
  };

  const shell = "mx-auto w-full max-w-[860px]";

  const backButton =
    (step > 1 || (step === 1 && !hasPreset) || step === STEP_RESULT) && branch ? (
      <button
        type="button"
        onClick={back}
        className="flex cursor-pointer items-center gap-2 font-tag text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-dim transition-colors hover:text-ink"
      >
        <ArrowLeft weight="bold" aria-hidden className="size-4" />
        {content.back}
      </button>
    ) : null;

  if (branch && step === STEP_RESULT) {
    return (
      <div className={shell}>
        <div className="flex items-center justify-between gap-4">
          <span className="marker marker-pe">{content.result.marker}</span>
          {backButton}
        </div>

        {broken.length === 0 ? (
          <div className="step-in mt-8">
            <h2
              ref={headingRef}
              tabIndex={-1}
              className="max-w-[22ch] text-balance text-3xl leading-[1.02] tracking-[-0.035em] text-ink outline-none md:text-[42px]"
              style={{ fontStretch: "88%", fontWeight: 660 }}
            >
              {content.result.none}
            </h2>
            <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-ink-dim md:text-lg">{content.result.noneLead}</p>
          </div>
        ) : (
          <>
            <div className="step-in mt-8 rounded-md border border-rule-strong bg-paper p-6 md:p-9">
              <h2 ref={headingRef} tabIndex={-1} aria-live="polite" className="flex flex-wrap items-baseline gap-x-4 gap-y-1 outline-none">
                <span className="font-tag text-[64px] leading-[0.85] tracking-[-0.05em] text-ink md:text-[104px]">{shown}</span>
                <span className="max-w-[16ch] text-xl leading-tight text-ink-dim md:text-2xl" style={{ fontStretch: "92%", fontWeight: 650 }}>
                  {content.result.unit}
                </span>
              </h2>
              <p className="mt-6 max-w-[56ch] text-base leading-relaxed text-ink-dim">{content.result.lead}</p>

              <div className="mt-7 rounded-sm border border-rule bg-pe-2 p-5 md:p-6">
                <p className="max-w-[60ch] text-sm leading-relaxed text-ink-dim">{content.result.money}</p>
                <p className="mt-3 font-tag text-4xl leading-none tracking-[-0.04em] text-ink md:text-5xl">
                  {currency.format(money)}
                </p>
              </div>

              {/* the arithmetic, printed: the claim is only as good as its factors */}
              <div className="mt-7 border-t border-rule pt-5">
                <span className="marker-quiet">{content.result.formula}</span>
                <dl className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    { value: String(perDay ?? 0), label: content.result.factorEnquiries },
                    { value: String(WORKING_DAYS), label: content.result.factorDays },
                    { value: `${Math.round(share * 100)}%`, label: content.result.factorShare },
                    { value: `${Math.round(CLOSE_RATE * 100)}%`, label: content.result.factorClose },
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
                {broken.map((leak) => (
                  <article key={leak.id} className="rounded-md border border-rule bg-paper p-5 md:p-6">
                    <span className="marker marker-pe">{services.find((service) => service.slug === leak.service)?.label}</span>
                    <h3 className="mt-4 text-xl leading-tight text-ink" style={{ fontStretch: "92%", fontWeight: 650 }}>
                      {leak.title}
                    </h3>
                    <dl className="mt-5 grid gap-4 text-sm">
                      <div className="border-t border-rule pt-3">
                        <dt className="marker-quiet">{content.impact}</dt>
                        <dd className="mt-2 leading-relaxed text-ink-dim">{leak.impact}</dd>
                      </div>
                      <div className="border-t border-rule pt-3">
                        <dt className="marker-quiet">{content.inspect}</dt>
                        <dd className="mt-2 leading-relaxed text-ink-dim">{leak.inspect}</dd>
                      </div>
                      <div className="border-t border-rule pt-3">
                        <dt className="marker-quiet">{content.fix}</dt>
                        <dd className="mt-2 flex gap-2 leading-relaxed text-ink">
                          <Wrench className="mt-0.5 size-4 shrink-0 text-pe-deep" weight="duotone" aria-hidden />
                          {leak.fix}
                        </dd>
                      </div>
                    </dl>
                    <Link
                      href={localePath(locale, `/services/${leak.service}`)}
                      className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink no-underline hover:text-pe-deep"
                    >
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
          <Link
            href={localePath(locale, "/contact")}
            className="press group inline-flex items-center gap-3 rounded-sm bg-ink px-5 py-3.5 text-base font-semibold text-paper no-underline hover:bg-pe hover:text-ink"
          >
            {broken.length === 0 ? content.result.noneAction : content.result.action}
            <ArrowRight weight="bold" aria-hidden className="size-[18px] transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
          <button type="button" onClick={restart} className="press cursor-pointer px-3 py-3.5 text-base font-semibold text-ink-dim hover:text-ink">
            {content.result.reset}
          </button>
        </div>
      </div>
    );
  }

  const onBranchStep = step === 0 || !branch;
  const leakIndex = step - 1;
  const isVolume = !onBranchStep && step === STEP_VOLUME;
  const isValue = !onBranchStep && step === STEP_VALUE;
  const leak = !onBranchStep && !isVolume && !isValue ? leaks[leakIndex] : null;

  const prompt = onBranchStep
    ? content.branch.prompt
    : leak
      ? leak.prompt
      : isVolume
        ? content.volume.prompt
        : content.value.prompt;

  const note = onBranchStep
    ? content.branch.note
    : isVolume
      ? content.volume.note
      : isValue
        ? content.value.note
        : null;

  const options = onBranchStep
    ? content.branches.map((item, index) => ({
        label: item.label,
        note: item.note,
        chosen: branchIndex === index,
        pick: () => chooseBranch(index),
      }))
    : leak
      ? leak.options.map((option) => ({
          label: option.label,
          note: undefined,
          chosen: shares[leakIndex] === option.share,
          pick: () => answerLeak(leakIndex, option.share),
        }))
      : isVolume
        ? content.volume.options.map((option) => ({
            label: option.label,
            note: undefined,
            chosen: perDay === option.perDay,
            pick: () => {
              setPerDay(option.perDay);
              go(STEP_VALUE);
            },
          }))
        : content.value.options.map((option) => ({
            label: option.label,
            note: undefined,
            chosen: amount === option.amount,
            pick: () => {
              setAmount(option.amount);
              go(STEP_RESULT);
            },
          }));

  return (
    <div className={shell}>
      <div className="flex items-center justify-between gap-4">
        <span className="marker-quiet" aria-live="polite">
          {branch ? `${content.progress} ${step + 1} / ${totalQuestions}` : null}
        </span>
        {backButton}
      </div>

      {/* the rail: one tick per question still to be answered */}
      <div aria-hidden className="mt-4 flex gap-1">
        {Array.from({ length: branch ? totalQuestions : 1 }, (_, index) => (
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
        key={`${branchIndex ?? "none"}-${step}`}
        className="step-in mt-8 max-w-[24ch] text-balance text-2xl leading-[1.06] tracking-[-0.03em] text-ink outline-none sm:text-3xl md:text-[40px]"
        style={{ fontStretch: "88%", fontWeight: 660 }}
      >
        {prompt}
      </h2>
      {note ? <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-ink-dim">{note}</p> : null}

      <div className="mt-8 grid gap-3">
        {options.map((option, index) => (
          <Option key={option.label} label={option.label} note={option.note} index={index} chosen={option.chosen} onPick={option.pick} />
        ))}
      </div>
    </div>
  );
}
