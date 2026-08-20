import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";

export function pageMetadata(locale: Locale, title: string, description: string, path: string): Metadata {
  return {
    title: `${title} | A&I`,
    description,
    alternates: {
      languages: {
        en: `/en${path}`,
        fr: `/fr${path}`,
      },
    },
  };
}
