"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, CheckCircle } from "@phosphor-icons/react";
import type { Dict } from "@/content/en";
import { Marker } from "./ui";
import { PatchLamp } from "./PatchLamp";

type Status = "idle" | "sending" | "ok" | "error";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function AuditForm({
  audit,
  locale,
  contact,
}: {
  audit: Dict["audit"];
  locale: string;
  contact: string;
}) {

  const [step, setStep] = useState(0);
  const [process, setProcess] = useState("");
  const [systems, setSystems] = useState<string[]>([]);
  const [other, setOther] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");

  const headingRef = useRef<HTMLParagraphElement>(null);
  const movedRef = useRef(false);

  useEffect(() => {
    if (movedRef.current) headingRef.current?.focus();
  }, [step, status]);

  const go = (next: number) => {
    movedRef.current = true;
    setStep(next);
  };

  const validateStep = () => {
    const found: Record<string, string> = {};
    if (step === 0 && !process) found.process = audit.pickOne;
    if (step === 2) {
      if (!name.trim()) found.name = audit.required;
      if (!email.trim()) found.email = audit.required;
      else if (!EMAIL.test(email.trim())) found.email = audit.invalidEmail;
    }
    setErrors(found);
    return Object.keys(found).length === 0;
  };

  const onNext = () => {
    if (validateStep()) go(step + 1);
  };

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!validateStep()) return;
    setStatus("sending");
    try {
      const response = await fetch("/api/audit", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          process,
          systems,
          other,
          name,
          company,
          email,
          locale,
        }),
      });
      if (!response.ok) throw new Error(String(response.status));
      movedRef.current = true;
      setStatus("ok");
    } catch {
      movedRef.current = true;
      setStatus("error");
    }
  };

  const toggleSystem = (value: string) => {
    setSystems((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value],
    );
  };

  return (
    <section id="project" className="scroll-mt-16 border-t border-rule bg-paper-2">
      <div className="mx-auto w-full max-w-[1240px] px-4 py-14 sm:px-8 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:gap-14">
          <div>
            <div className="flex items-baseline gap-3">
              <Marker>{audit.designation}</Marker>
            </div>
            <h2
              className="mt-5 max-w-[18ch] text-balance text-3xl leading-[1.05] tracking-[-0.025em] text-ink sm:text-4xl md:text-5xl"
              style={{ fontStretch: "90%", fontWeight: 600 }}
            >
              {audit.title}
            </h2>
            <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-ink-dim md:text-lg">
              {audit.lead}
            </p>

            <ul className="mt-9 border-t border-rule">
              {audit.assurances.map((line) => (
                <li key={line} className="flex items-start gap-3.5 border-b border-rule py-4">
                  <CheckCircle className="mt-0.5 size-[19px] shrink-0 text-pe-deep" weight="fill" />
                  <span className="max-w-[44ch] text-base leading-relaxed text-ink-dim">
                    {line}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 rounded-md border border-rule-strong bg-paper shadow-[0_24px_70px_oklch(19%_0.018_145/0.07)]">
            {status === "ok" ? (
              <div className="step-in p-6 md:p-8">
                {/* the request, landed: same wire/lamp language as the hero patch field */}
                <div className="flex items-center gap-3">
                  <span className="marker-quiet">{audit.successRoute}</span>
                  <svg width="52" height="14" viewBox="0 0 52 14" aria-hidden className="shrink-0">
                    <path
                      className="wire-draw"
                      d="M1 7 H51"
                      pathLength={100}
                      fill="none"
                      stroke="var(--color-pe-deep)"
                      strokeWidth={2.25}
                      strokeLinecap="round"
                    />
                    <path
                      className="continuity"
                      d="M1 7 H51"
                      pathLength={100}
                      fill="none"
                      stroke="var(--color-paper)"
                      strokeWidth={1.15}
                      strokeLinecap="round"
                    />
                  </svg>
                  <Marker tone="pe">A&amp;I</Marker>
                  <PatchLamp on color="var(--color-pe-deep)" className="commit-in" style={{ animationDelay: "680ms" }} />
                </div>
                <p
                  ref={headingRef}
                  tabIndex={-1}
                  className="mt-5 text-2xl text-ink outline-none"
                  style={{ fontStretch: "92%", fontWeight: 600 }}
                >
                  {audit.successTitle}
                </p>
                <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-ink-dim">
                  {audit.successBody}
                </p>
              </div>
            ) : status === "error" ? (
              <div className="step-in p-6 md:p-8">
                <p
                  ref={headingRef}
                  tabIndex={-1}
                  className="text-2xl text-fault outline-none"
                  style={{ fontStretch: "92%", fontWeight: 600 }}
                >
                  {audit.errorTitle}
                </p>
                <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-ink-dim">
                  {audit.errorBody}
                </p>
                <a
                  href={`mailto:${contact}`}
                  className="mt-6 inline-flex items-center gap-2.5 rounded-sm bg-pe px-5 py-3 text-sm text-ink no-underline transition-colors duration-150 hover:bg-ink hover:text-paper"
                  style={{ fontStretch: "94%", fontWeight: 600 }}
                >
                  {audit.errorAction}
                  <ArrowRight className="size-[16px]" weight="bold" />
                </a>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <ol className="flex border-b border-rule">
                  {audit.steps.map((item, index) => (
                    <li
                      key={item.n}
                      aria-current={index === step ? "step" : undefined}
                      className={`flex min-w-0 flex-1 items-center justify-center px-3 py-3.5 text-sm transition-colors duration-200 ease-out sm:px-4 ${
                        index === step
                          ? "bg-pe text-ink"
                          : index < step
                            ? "text-ink-dim"
                            : "text-rule-strong"
                      }`}
                    >
                      {index < step ? <Check className="mr-2 size-[15px]" weight="bold" /> : null}
                      <span className="min-w-0 truncate">{item.label}</span>
                    </li>
                  ))}
                </ol>

                <div key={step} className="step-in p-6 md:p-8">
                  <p
                    ref={headingRef}
                    tabIndex={-1}
                    className="text-lg text-ink outline-none md:text-xl"
                    style={{ fontStretch: "94%", fontWeight: 600 }}
                  >
                    {step === 0
                      ? audit.step1.question
                      : step === 1
                        ? audit.step2.question
                        : audit.step3.question}
                  </p>

                  {step === 0 ? (
                    <fieldset className="mt-6">
                      <legend className="sr-only">{audit.step1.question}</legend>
                      <div className="grid gap-px bg-rule sm:grid-cols-2">
                        {audit.step1.options.map((option) => (
                          <label
                            key={option}
                            className="flex cursor-pointer items-center gap-3 bg-paper px-4 py-3.5 text-sm text-ink transition-colors duration-150 hover:bg-paper-3 has-checked:bg-pe has-checked:text-ink"
                          >
                            <input
                              type="radio"
                              name="process"
                              value={option}
                              checked={process === option}
                              onChange={() => {
                                setProcess(option);
                                setErrors({});
                              }}
                              className="size-[15px] shrink-0 appearance-none rounded-full border border-rule-strong transition-colors duration-150 checked:border-[5px] checked:border-ink"
                            />
                            {option}
                          </label>
                        ))}
                      </div>
                      {errors.process ? (
                        <p className="mt-3 text-sm text-fault">{errors.process}</p>
                      ) : null}
                    </fieldset>
                  ) : null}

                  {step === 1 ? (
                    <fieldset className="mt-6">
                      <legend className="sr-only">{audit.step2.question}</legend>
                      <p className="mb-4 text-sm text-ink-dim">{audit.step2.hint}</p>
                      <div className="grid gap-px bg-rule sm:grid-cols-2">
                        {audit.step2.options.map((option) => (
                          <label
                            key={option}
                            className="flex cursor-pointer items-center gap-3 bg-paper px-4 py-3.5 text-sm text-ink transition-colors duration-150 hover:bg-paper-3 has-checked:bg-pe has-checked:text-ink"
                          >
                            <input
                              type="checkbox"
                              value={option}
                              checked={systems.includes(option)}
                              onChange={() => toggleSystem(option)}
                              className="size-[15px] shrink-0 appearance-none rounded-sm border border-rule-strong transition-colors duration-150 checked:border-ink checked:bg-ink"
                            />
                            {option}
                          </label>
                        ))}
                      </div>
                      <label className="mt-6 block">
                        <span className="marker-quiet">{audit.step2.other}</span>
                        <input
                          type="text"
                          value={other}
                          onChange={(event) => setOther(event.target.value)}
                          placeholder={audit.step2.otherPlaceholder}
                          className="mt-2 w-full rounded-sm border border-rule-strong bg-paper px-4 py-3 text-sm text-ink outline-none transition-colors duration-150 focus:border-pe-deep"
                        />
                      </label>
                    </fieldset>
                  ) : null}

                  {step === 2 ? (
                    <div className="mt-6 space-y-5">
                      <label className="block">
                        <span className="marker-quiet">{audit.step3.name}</span>
                        <input
                          type="text"
                          value={name}
                          onChange={(event) => setName(event.target.value)}
                          placeholder={audit.step3.namePlaceholder}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? "err-name" : undefined}
                          className="mt-2 w-full rounded-sm border border-rule-strong bg-paper px-4 py-3 text-sm text-ink outline-none transition-colors duration-150 focus:border-pe-deep aria-invalid:border-fault"
                        />
                        {errors.name ? (
                          <span id="err-name" className="mt-2 block text-sm text-fault">
                            {errors.name}
                          </span>
                        ) : null}
                      </label>

                      <label className="block">
                        <span className="marker-quiet">{audit.step3.company}</span>
                        <input
                          type="text"
                          value={company}
                          onChange={(event) => setCompany(event.target.value)}
                          placeholder={audit.step3.companyPlaceholder}
                          className="mt-2 w-full rounded-sm border border-rule-strong bg-paper px-4 py-3 text-sm text-ink outline-none transition-colors duration-150 focus:border-pe-deep"
                        />
                      </label>

                      <label className="block">
                        <span className="marker-quiet">{audit.step3.email}</span>
                        <input
                          type="email"
                          value={email}
                          onChange={(event) => setEmail(event.target.value)}
                          placeholder={audit.step3.emailPlaceholder}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? "err-email" : undefined}
                          className="mt-2 w-full rounded-sm border border-rule-strong bg-paper px-4 py-3 text-sm text-ink outline-none transition-colors duration-150 focus:border-pe-deep aria-invalid:border-fault"
                        />
                        {errors.email ? (
                          <span id="err-email" className="mt-2 block text-sm text-fault">
                            {errors.email}
                          </span>
                        ) : null}
                      </label>

                      <p className="border-t border-rule-strong pt-5 text-sm leading-relaxed text-ink-dim">
                        {audit.step3.consent}
                      </p>
                    </div>
                  ) : null}

                  <div className="mt-8 flex items-center gap-3">
                    {step > 0 ? (
                      <button
                        type="button"
                        onClick={() => go(step - 1)}
                        className="rounded-sm border border-rule-strong px-5 py-3 text-sm text-ink transition-colors duration-150 hover:border-rule-strong hover:text-ink"
                        style={{ fontStretch: "94%", fontWeight: 600 }}
                      >
                        {audit.back}
                      </button>
                    ) : null}

                    {step < 2 ? (
                      <button
                        type="button"
                        onClick={onNext}
                        className="inline-flex items-center gap-2.5 rounded-sm bg-pe px-5 py-3 text-sm text-ink transition-colors duration-150 hover:bg-ink hover:text-paper"
                        style={{ fontStretch: "94%", fontWeight: 600 }}
                      >
                        {audit.next}
                        <ArrowRight className="size-[16px]" weight="bold" />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={status === "sending"}
                        className="inline-flex items-center gap-2.5 rounded-sm bg-pe px-5 py-3 text-sm text-ink transition-colors duration-150 hover:bg-ink hover:text-paper disabled:cursor-not-allowed disabled:bg-rule-strong disabled:text-paper"
                        style={{ fontStretch: "94%", fontWeight: 600 }}
                      >
                        {status === "sending" ? audit.sending : audit.submit}
                        <ArrowRight className="size-[16px]" weight="bold" />
                      </button>
                    )}

                    <span className="ml-auto text-xs font-semibold text-ink-dim">
                      {audit.progress} {step + 1} {audit.of} 3
                    </span>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
