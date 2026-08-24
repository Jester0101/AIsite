import type { DiagnosticContent } from "./diagnostic";
import { diagnosticEn } from "./diagnostic.en";
import { diagnosticFr } from "./diagnostic.fr";

export const diagnosticContent = {
  en: diagnosticEn,
  fr: diagnosticFr,
} as const satisfies Record<"en" | "fr", DiagnosticContent>;
