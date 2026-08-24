import { DirectionChain } from "./DirectionChain";
import type { ChainLabels, DirectionItem } from "./types";
import { Marker } from "../ui";

/**
 * The frame around the chain. It carries the direction's name and nothing
 * else: the state and the outcome are read off the chain itself, so a tick
 * and a promise sitting on top of the diagram would only say it twice.
 */
export function DirectionVisual({ item, labels }: { item: DirectionItem; labels: ChainLabels }) {
  return (
    <figure className="relative flex min-h-[330px] flex-col overflow-hidden rounded-md border border-rule-strong bg-paper-2 p-5 sm:p-7">
      <div aria-hidden className="sheet pointer-events-none absolute inset-0 opacity-55" />
      <figcaption className="relative flex flex-wrap items-center justify-between gap-3">
        <Marker tone="quiet">{item.name}</Marker>
      </figcaption>
      <div className="relative flex flex-1 flex-col">
        <DirectionChain item={item} labels={labels} />
      </div>
    </figure>
  );
}
