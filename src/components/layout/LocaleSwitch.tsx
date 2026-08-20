"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeNames, otherLocale, type Locale } from "@/lib/i18n";
import { switchLocale } from "@/lib/routes";

export function LocaleSwitch({ locale, inverted = false }: { locale: Locale; inverted?: boolean }) {
  const pathname = usePathname();
  const other = otherLocale(locale);

  return (
    <Link
      href={switchLocale(pathname, other)}
      hrefLang={other}
      aria-label={localeNames[other]}
      className={`marker-quiet no-underline transition-colors duration-200 ${inverted ? "text-paper/60 hover:text-paper" : "hover:text-ink"}`}
    >
      {other.toUpperCase()}
    </Link>
  );
}
