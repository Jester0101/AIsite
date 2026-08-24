import type { CSSProperties } from "react";

export function PatchLamp({
  on,
  color,
  className = "",
  style,
}: {
  on: boolean;
  color: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      aria-hidden
      className={`size-[9px] shrink-0 rounded-full transition-[background-color,box-shadow,opacity] duration-300 ease-out ${
        on ? "lamp-on" : "opacity-45"
      } ${className}`}
      style={{
        backgroundColor: on ? color : "var(--color-rule-strong)",
        color,
        ...style,
      }}
    />
  );
}
