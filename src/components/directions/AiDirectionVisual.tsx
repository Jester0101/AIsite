import {
  ArrowRight,
  CheckCircle,
  FileText,
  Sparkle,
  UserFocus,
} from "@phosphor-icons/react";
import type { DirectionVisualLabels } from "./types";

export function AiDirectionVisual({
  labels,
}: {
  labels: DirectionVisualLabels;
}) {
  const steps = [
    { label: labels.primary, Icon: FileText, tone: "bg-paper" },
    { label: labels.secondary, Icon: Sparkle, tone: "bg-pe-2" },
    { label: labels.tertiary, Icon: UserFocus, tone: "bg-ink text-paper" },
  ];

  return (
    <div className="mx-auto mt-8 max-w-[500px]">
      <div className="grid grid-cols-[minmax(0,1fr)_18px_minmax(0,1fr)_18px_minmax(0,1fr)] items-stretch gap-2">
        {steps.map(({ label, Icon, tone }, index) => (
          <div key={label} className="contents">
            <div
              className={`step-in flex min-h-[138px] min-w-0 flex-col items-center justify-center rounded-sm border border-rule-strong p-3 text-center ${tone}`}
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <span className="grid size-[46px] place-items-center rounded-full border border-current/25">
                <Icon className="size-[23px]" weight={index === 1 ? "fill" : "bold"} />
              </span>
              <span className="mt-4 text-balance text-sm font-semibold leading-tight">
                {label}
              </span>
            </div>
            {index < steps.length - 1 ? (
              <ArrowRight
                aria-hidden
                className="step-in size-[18px] self-center text-pe-deep"
                style={{ animationDelay: `${index * 120 + 80}ms` }}
                weight="bold"
              />
            ) : null}
          </div>
        ))}
      </div>
      <div
        className="step-in mt-4 flex items-center justify-center gap-2 rounded-sm border border-rule-strong bg-paper px-4 py-3 text-center text-sm font-semibold text-ink"
        style={{ animationDelay: "390ms" }}
      >
        <CheckCircle className="size-[19px] shrink-0 text-pe-deep" weight="fill" />
        {labels.result}
      </div>
    </div>
  );
}
