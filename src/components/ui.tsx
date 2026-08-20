import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export type Role = "signal" | "check" | "isolated";
export type Ground = "paper" | "paper-2" | "ink" | "pe";

/**
 * Colour means conductor function, never decoration.
 * `color` is the drawn line on paper, where a hairline needs contrast.
 * `fill`/`on` are the saturated anchor block and what stays readable on it.
 */
export const conductor: Record<
  Role,
  { color: string; onInk: string; fill: string; on: string; glyph: string }
> = {
  signal: {
    color: "var(--color-conductor-signal)",
    onInk: "var(--color-pe)",
    fill: "var(--color-pe)",
    on: "var(--color-ink)",
    glyph: "FLOW",
  },
  check: {
    color: "var(--color-conductor-check)",
    onInk: "var(--color-paper)",
    fill: "var(--color-ink)",
    on: "var(--color-paper)",
    glyph: "CHECK",
  },
  isolated: {
    color: "var(--color-conductor-isolated)",
    onInk: "var(--color-paper-3)",
    fill: "var(--color-paper-3)",
    on: "var(--color-ink)",
    glyph: "OWN",
  },
};

const known = (role: string): Role =>
  role === "check" || role === "isolated" ? role : "signal";

export function roleColor(role: string, onDark = false): string {
  const entry = conductor[known(role)];
  return onDark ? entry.onInk : entry.color;
}

export function roleGlyph(role: string): string {
  return conductor[known(role)].glyph;
}

/** Saturated anchor block for a terminal, and the ink that stays legible on it. */
export function roleFill(role: string): string {
  return conductor[known(role)].fill;
}

export function roleOn(role: string): string {
  return conductor[known(role)].on;
}

/**
 * The printed marker tag. The one repeated artefact that carries identity
 * across the whole site, standing in for a logo that does not exist yet.
 */
export function Marker({
  children,
  tone = "printed",
  className = "",
}: {
  children: ReactNode;
  tone?: "printed" | "pe" | "invert" | "quiet";
  className?: string;
}) {
  if (tone === "quiet") {
    return <span className={`marker-quiet ${className}`}>{children}</span>;
  }
  const tint =
    tone === "pe"
      ? "marker-pe"
      : tone === "invert"
        ? "bg-paper text-ink"
        : "";
  return <span className={`marker ${tint} ${className}`}>{children}</span>;
}

/** A length of DIN rail, drawn rather than photographed. */
export function RailBar({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`rail-drawn h-[9px] w-full ${className}`} />;
}

const grounds: Record<
  Ground,
  { shell: string; title: string; lead: string; hair: string; marker: "printed" | "pe" | "invert" }
> = {
  paper: {
    shell: "bg-paper text-ink border-t border-rule",
    title: "text-ink",
    lead: "text-ink-dim",
    hair: "bg-rule",
    marker: "printed",
  },
  "paper-2": {
    shell: "bg-paper-2 text-ink border-t border-rule",
    title: "text-ink",
    lead: "text-ink-dim",
    hair: "bg-rule-strong",
    marker: "printed",
  },
  ink: {
    shell: "bg-paper-2 text-ink border-t border-rule",
    title: "text-ink",
    lead: "text-ink-dim",
    hair: "bg-rule-strong",
    marker: "pe",
  },
  pe: {
    shell: "bg-pe-2 text-ink border-t border-rule",
    title: "text-ink",
    lead: "text-ink/75",
    hair: "bg-ink/25",
    marker: "invert",
  },
};

/** A section of the drawing, designated the way a terminal group is. */
export function Section({
  id,
  designation,
  title,
  lead,
  ground = "paper",
  children,
  className = "",
  showDesignation = false,
}: {
  id?: string;
  designation: string;
  title: string;
  lead?: string;
  ground?: Ground;
  children: ReactNode;
  className?: string;
  showDesignation?: boolean;
}) {
  const tone = grounds[ground];

  return (
    <section id={id} className={`scroll-mt-20 ${tone.shell} ${className}`}>
      <div className="mx-auto w-full max-w-[1240px] px-4 py-12 sm:px-8 md:py-14">
        <Reveal>
          <header className="mb-9 md:mb-12">
            {showDesignation ? (
              <Marker tone={tone.marker}>{designation}</Marker>
            ) : null}
            <h2
              className={`${showDesignation ? "mt-5" : ""} max-w-[19ch] text-balance text-3xl leading-[1.02] tracking-[-0.035em] sm:text-4xl md:text-5xl ${tone.title}`}
              style={{ fontStretch: "90%", fontWeight: 600 }}
            >
              {title}
            </h2>
            {lead ? (
              <p className={`mt-5 max-w-[52ch] text-base leading-relaxed md:text-lg ${tone.lead}`}>
                {lead}
              </p>
            ) : null}
          </header>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
