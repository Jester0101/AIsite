import { FlowArrow } from "@phosphor-icons/react";
import type { DirectionVisualLabels } from "./types";

export function AutomationDirectionVisual({
  labels,
}: {
  labels: DirectionVisualLabels;
}) {
  return (
    <div className="automation-route relative mx-auto mt-12 h-[210px] w-full max-w-[430px]">
      <div className="absolute left-[30px] right-[30px] top-[112px] h-[3px] rounded-full bg-ink/20 sm:left-[44px] sm:right-[44px]" />
      <span className="route-token absolute left-[34px] top-[103px] z-10 size-[20px] rounded-full border-[5px] border-ink bg-pe sm:left-[48px]" />
      <div className="relative z-20 flex justify-between">
        {[labels.primary, labels.secondary, labels.tertiary].map((label, index) => (
          <div key={label} className="flex w-[72px] flex-col items-center text-center min-[360px]:w-[88px] sm:w-[112px]">
            <span
              className={`grid size-[50px] place-items-center rounded-full border border-ink sm:size-[58px] ${index === 1 ? "bg-pe" : "bg-paper"}`}
            >
              <FlowArrow
                className="size-[25px]"
                weight={index === 1 ? "bold" : "regular"}
              />
            </span>
            <span className="mt-3 text-xs font-semibold leading-tight text-ink sm:text-sm">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
