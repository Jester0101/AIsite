/**
 * Business facts that should have one source of truth.
 * The studio name is intentionally provisional: the founders have not chosen
 * a final agency name, so public UI uses only their initials.
 */
export const siteConfig = {
  brand: {
    short: "A&I",
    legalName: null,
  },
  people: [
    { id: "alexander", name: "Alexander", image: null },
    { id: "ivan", name: "Ivan", image: null },
  ],
  contact: "ai.automation.lu@gmail.com",
} as const;
