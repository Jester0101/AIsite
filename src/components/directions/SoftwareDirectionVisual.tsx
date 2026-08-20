import { BracketsCurly, Sparkle } from "@phosphor-icons/react";
import type { DirectionVisualLabels } from "./types";

export function SoftwareDirectionVisual({
  labels,
}: {
  labels: DirectionVisualLabels;
}) {
  return (
    <div className="relative mx-auto mt-9 h-[230px] max-w-[470px]">
      <div className="absolute left-0 top-4 w-[56%] rounded-md border border-ink bg-paper p-5 shadow-[0_18px_45px_oklch(19%_0.018_145/0.08)]">
        <BracketsCurly className="size-[25px] text-pe-deep" />
        <p className="mt-5 text-lg font-semibold text-ink">{labels.primary}</p>
        <p className="mt-2 text-sm text-ink-dim">{labels.tertiary}</p>
      </div>
      <div
        className="step-in absolute bottom-2 right-0 w-[52%] rounded-md border border-ink bg-pe p-5 shadow-[0_18px_45px_oklch(19%_0.018_145/0.12)]"
        style={{ animationDelay: "160ms" }}
      >
        <Sparkle className="size-[24px] text-ink" weight="fill" />
        <p className="mt-5 text-lg font-semibold text-ink">{labels.secondary}</p>
        <p className="mt-2 text-sm text-ink/65">{labels.status}</p>
      </div>
    </div>
  );
}
