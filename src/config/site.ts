/**
 * Business facts that should have one source of truth.
 * The studio name is intentionally provisional, and the team is presented by
 * role rather than by name until the full line-up is settled.
 */
export const siteConfig = {
  brand: {
    short: "A&I",
    legalName: null,
  },
  people: [
    { id: "engineering", image: null },
    { id: "audit", image: null },
  ],
  contact: "ai.automation.lu@gmail.com",
} as const;
