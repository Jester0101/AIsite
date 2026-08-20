import Image from "next/image";

export function MediaSlot({ title, note, src, alt = "", initials }: { title: string; note: string; src?: string | null; alt?: string; initials?: string }) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-rule-strong bg-paper-3">
      {src ? (
        <Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
      ) : (
        <>
          <div aria-hidden className="sheet absolute inset-0 opacity-70" />
          <div aria-hidden className="absolute -right-12 -top-12 size-44 rounded-full border border-rule-strong bg-pe/25" />
          {initials ? <span aria-hidden className="absolute bottom-2 right-5 text-[7rem] leading-none tracking-[-0.08em] text-ink/8" style={{ fontStretch: "80%", fontWeight: 760 }}>{initials}</span> : null}
          <div className="absolute inset-x-5 bottom-5 rounded-sm border border-rule bg-paper/92 p-4 backdrop-blur-sm">
            <p className="text-base font-semibold text-ink">{title}</p>
            <p className="mt-1 text-sm text-ink-dim">{note}</p>
          </div>
        </>
      )}
    </div>
  );
}
