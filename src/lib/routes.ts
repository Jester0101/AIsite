import type { Locale } from "@/lib/i18n";

export const serviceSlugs = [
  "web-development",
  "custom-software",
  "automation",
  "ai-enablement",
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

export function localePath(locale: Locale, path = "") {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${clean}`;
}

export function switchLocale(pathname: string, locale: Locale) {
  const segments = pathname.split("/").filter(Boolean);
  if (segments[0] === "en" || segments[0] === "fr") segments[0] = locale;
  else segments.unshift(locale);
  return `/${segments.join("/")}`;
}

export const directionService: Record<string, ServiceSlug> = {
  web: "web-development",
  software: "custom-software",
  automation: "automation",
  ai: "ai-enablement",
};
