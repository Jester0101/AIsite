import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import type { PagesContent, ServicePage } from "@/content/pages";
import type { Locale } from "@/lib/i18n";
import { localePath } from "@/lib/routes";
import { Marker } from "@/components/ui";

export function ServicesGrid({ items, locale, labels }: { items: ServicePage[]; locale: Locale; labels: PagesContent["common"] }) {
  return (
    <div className="grid gap-px overflow-hidden rounded-md border border-rule-strong bg-rule md:grid-cols-2">
      {items.map((service, index) => (
        <Link key={service.slug} href={localePath(locale, `/services/${service.slug}`)} className="group relative min-h-[340px] overflow-hidden bg-paper p-6 text-ink no-underline transition-colors duration-300 hover:bg-pe-2 md:p-8">
          <div aria-hidden className={`absolute -right-12 -top-16 size-44 rounded-full border border-rule-strong transition-transform duration-500 group-hover:scale-110 ${index % 2 ? "bg-paper-3/50" : "bg-pe/20"}`} />
          <Marker tone={index === 0 ? "pe" : "printed"}>{service.marker}</Marker>
          <h2 className="relative mt-16 max-w-[16ch] text-3xl leading-[1.02] tracking-[-0.035em] md:text-4xl" style={{ fontStretch: "88%", fontWeight: 650 }}>{service.title}</h2>
          <p className="relative mt-4 max-w-[44ch] text-base leading-relaxed text-ink-dim">{service.summary}</p>
          <span className="relative mt-8 inline-flex items-center gap-2 font-semibold">
            {labels.viewService}
            <ArrowRight className="size-[18px] transition-transform duration-200 group-hover:translate-x-1" weight="bold" />
          </span>
        </Link>
      ))}
    </div>
  );
}
