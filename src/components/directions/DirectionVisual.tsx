import type { ComponentType } from "react";
import { CheckCircle } from "@phosphor-icons/react";
import { AiDirectionVisual } from "./AiDirectionVisual";
import { AutomationDirectionVisual } from "./AutomationDirectionVisual";
import { SoftwareDirectionVisual } from "./SoftwareDirectionVisual";
import type { DirectionItem, DirectionVisualLabels } from "./types";
import { WebDirectionVisual } from "./WebDirectionVisual";

type VisualComponent = ComponentType<{ labels: DirectionVisualLabels }>;

const visualByDirection: Record<string, VisualComponent> = {
  web: WebDirectionVisual,
  software: SoftwareDirectionVisual,
  automation: AutomationDirectionVisual,
  ai: AiDirectionVisual,
};

export function DirectionVisual({ item }: { item: DirectionItem }) {
  const Visual = visualByDirection[item.id] ?? WebDirectionVisual;

  return (
    <div
      className="relative min-h-[330px] overflow-hidden rounded-md border border-rule-strong bg-paper-2 p-5 sm:p-7"
      role="img"
      aria-label={`${item.name}: ${item.summary}`}
    >
      <div aria-hidden className="sheet pointer-events-none absolute inset-0 opacity-55" />
      <div className="relative flex flex-wrap items-center justify-between gap-3">
        <span className="marker-quiet">{item.name}</span>
        <span className="flex items-center gap-2 text-xs font-semibold text-pe-deep">
          <CheckCircle className="size-[17px]" weight="fill" />
          {item.visual.status}
        </span>
      </div>
      <div className="relative">
        <Visual labels={item.visual} />
      </div>
    </div>
  );
}
