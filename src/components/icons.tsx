/**
 * Icons drawn in the world's own grammar: schematic symbols from an
 * installation drawing, one stroke weight, round caps and joins because a
 * drawn line ends soft. Never a unicode glyph standing in for a symbol.
 */
type IconProps = { className?: string; style?: React.CSSProperties };

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function TerminalIcon({ className, style }: IconProps) {
  return (
    <svg {...base} className={className} style={style} aria-hidden>
      <rect x="4.5" y="7.5" width="15" height="9" rx="2.5" />
      <path d="M9.5 7.5v9M14.5 7.5v9M2.5 12h2M19.5 12h2" />
    </svg>
  );
}

export function DiagramIcon({ className, style }: IconProps) {
  return (
    <svg {...base} className={className} style={style} aria-hidden>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
      <path d="M8 8.5v7M8 11.5h5.5a2 2 0 0 1 2 2v1.5" />
      <circle cx="8" cy="8.5" r="0.9" />
      <circle cx="15.5" cy="15.5" r="0.9" />
    </svg>
  );
}

export function ProbeIcon({ className, style }: IconProps) {
  return (
    <svg {...base} className={className} style={style} aria-hidden>
      <path d="M4.5 19.5 13 11" />
      <path d="M11.5 7.8a3 3 0 0 1 4.2 0l.5.5a3 3 0 0 1 0 4.2" />
      <path d="M15.5 4.5 19.5 8.5" />
      <circle cx="4.5" cy="19.5" r="1.6" />
    </svg>
  );
}

export function KeyIcon({ className, style }: IconProps) {
  return (
    <svg {...base} className={className} style={style} aria-hidden>
      <circle cx="7.5" cy="12" r="3.6" />
      <path d="M11.1 12H21M18.2 12v3.2M14.6 12v2.4" />
    </svg>
  );
}

export function EarthIcon({ className, style }: IconProps) {
  return (
    <svg {...base} className={className} style={style} aria-hidden>
      <path d="M12 3.5v8.5M6.5 12h11M8.8 15.6h6.4M10.6 19h2.8" />
    </svg>
  );
}

export function LampIcon({ className, style }: IconProps) {
  return (
    <svg {...base} className={className} style={style} aria-hidden>
      <circle cx="12" cy="12" r="6.8" />
      <path d="M12 5.2v13.6M5.2 12h13.6" />
    </svg>
  );
}

export function ArrowIcon({ className, style }: IconProps) {
  return (
    <svg {...base} className={className} style={style} aria-hidden>
      <path d="M4 12h14.5M13 6.5 18.5 12 13 17.5" />
    </svg>
  );
}

export function CheckIcon({ className, style }: IconProps) {
  return (
    <svg {...base} className={className} style={style} aria-hidden>
      <path d="M4.5 12.5 9.5 17.5 19.5 6.5" />
    </svg>
  );
}

export function IsolatorIcon({ className, style }: IconProps) {
  return (
    <svg {...base} className={className} style={style} aria-hidden>
      <path d="M3 17.5h4.2M16.8 17.5H21M8.6 16.6 16 8.5" />
      <circle cx="7.8" cy="17.5" r="1.5" />
      <circle cx="16.2" cy="17.5" r="1.5" />
    </svg>
  );
}

export function InboxIcon({ className, style }: IconProps) {
  return (
    <svg {...base} className={className} style={style} aria-hidden>
      <rect x="3.5" y="5" width="17" height="14" rx="2.5" />
      <path d="M3.5 13h4l1.6 2.6h5.8L16.5 13h4" />
    </svg>
  );
}

export function SheetIcon({ className, style }: IconProps) {
  return (
    <svg {...base} className={className} style={style} aria-hidden>
      <rect x="4.5" y="3.5" width="15" height="17" rx="2.5" />
      <path d="M4.5 9h15M9.5 9v11.5M14.5 9v11.5" />
    </svg>
  );
}

export function ClockIcon({ className, style }: IconProps) {
  return (
    <svg {...base} className={className} style={style} aria-hidden>
      <circle cx="12" cy="12" r="8.2" />
      <path d="M12 7.4V12l3.2 2" />
    </svg>
  );
}

export function ShieldIcon({ className, style }: IconProps) {
  return (
    <svg {...base} className={className} style={style} aria-hidden>
      <path d="M12 3.2 19 6v5.6c0 4-2.9 7.3-7 9.2-4.1-1.9-7-5.2-7-9.2V6z" />
      <path d="M9.2 12.2 11.4 14.4 15.2 10.2" />
    </svg>
  );
}

export function PlugIcon({ className, style }: IconProps) {
  return (
    <svg {...base} className={className} style={style} aria-hidden>
      <path d="M9 3.5v5M15 3.5v5" />
      <path d="M5.8 8.5h12.4v2.6a6.2 6.2 0 0 1-6.2 6.2 6.2 6.2 0 0 1-6.2-6.2z" />
      <path d="M12 17.3v3.2" />
    </svg>
  );
}
