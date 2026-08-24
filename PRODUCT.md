# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router) + TypeScript + Tailwind CSS v4, scaffolded with create-next-app in `src/`. User's decision. A backend will be attached later, so the marketing site must not assume a server today: forms and booking need a swappable integration seam rather than a hardcoded provider. Two locales from day one: English and French, routed under `/en` and `/fr`.

## Users

Three confirmed buyer profiles, all inside European SMEs:

1. **Owner / managing director, 5–50 employees.** Decides alone, short sales cycle. Pain: the team is drowning in manual work and hiring another person is expensive. Evaluates on whether the pain is described accurately and on how fast something real appears.
2. **COO / operations lead, 50–250 employees.** Systems and processes exist but are not connected. Longer cycle, larger budget, needs assurances about data handling and about what happens after handover.
3. **Head of sales / marketing.** Cares about leads: intake, qualification, response speed, CRM hygiene. Fastest measurable return, most concrete before/after.

All three are non-technical or semi-technical and are evaluating vendors, not shopping for a product.

## Product Purpose

The studio is a small technical team for European SMEs, currently represented by the initials **A&I** while the final agency name is undecided. The team is presented by role, never by name: the line-up is still changing and named people on the site would go stale before the copy did. It covers what a business needs built and kept running: websites and web applications, custom software and individual features, integrations between existing tools, business-process automation, AI agents put on defined tasks, and training a client's own team to work with AI. Success is a client running something in production that they own, on infrastructure they control, with their people able to keep using it.

## Positioning

Two confirmed differentiators, both of which must survive into every surface:

1. **Data stays in the EU.** European hosting and GDPR-compliant handling, positioned against US-hosted AI tooling. This is the entry ticket for conservative and regulated SMEs.
2. **Engineers, not no-code assemblers.** Real development and API integrations rather than template glue in Zapier-class tools that breaks a month later. The claim is durability and depth, not speed of demo.

The combination is the position: a neighboring agency can claim one or the other, few can claim both truthfully.

## Operating Context

Clients are evaluated in an existing, messy tool stack — CRM, mailboxes, spreadsheets, ERP, accounting, document folders — where the failure mode is not "no software" but "software that does not talk to each other". Prospects arrive from outbound email and referral rather than search, so the site is most often opened cold, on a phone, right after a first-contact message, by someone deciding in under a minute whether these people are serious.

## Capabilities and Constraints

- A small team, currently growing past two. Capacity, not demand, is the ceiling; the site must not promise agency scale, and must not state a headcount that will be wrong next month.
- Directions confirmed by the founders (2026-08-19): websites and web applications, custom software and individual features, integrations between tools, internal process automation, lead intake and qualification, AI agents, AI training and enablement for a client's team, data work. These are equal directions, not a core plus extras.
- **Undecided, must not be invented:** pricing, engagement length, SLA, team size claims, retention or ROI figures, hosting provider names, certifications (ISO, CNPD, SOC2).
- The GDPR/EU claim is a commitment about where work is hosted, not a certification. Copy must phrase it as a practice, never as an accreditation the agency does not hold.

## Brand Commitments

- Final agency name: **undecided**. Public UI uses **A&I** without presenting it as a registered name.
- **No personal names anywhere in the product.** Roles only (`Lead engineer`, `Audit and growth`). The structure keeps photo and person slots so a name can be added later without a rewrite.
- No logo, no domain, no visual identity exists yet.
- Reference sites the user pointed at as tonal neighbours, not templates to copy: baceagency.com (dark, technical, workflow micro-diagrams, outcome numbers) and letzagents.lu (EU/GDPR trust, per-industry verticals).
- Voice: plain, concrete, engineer-to-operator. No AI hype vocabulary, no "revolutionize", no invented urgency.

## Evidence on Hand

**None.** No clients, no case studies, no logos, no testimonials, no metrics, no press, no booking link, no screenshots of shipped work.

This is a hard constraint, not a gap to fill. The site must not contain a client logo wall, testimonial cards, "97+ projects"-style counters, star ratings, or named case studies. Credibility has to be earned structurally instead: showing the actual mechanics of the work, being specific about scope and process, publishing what the engagement really looks like, and demonstrating capability directly rather than asserting it. Every place where proof would normally sit must either carry real substance or not exist.

## Product Principles

1. **Show the mechanism, not the adjective.** With no track record to lean on, the concrete depiction of how the work is actually done is the proof.
2. **Never fabricate social proof.** Absent evidence is designed around, never simulated.
3. **The client owns the result.** Work is delivered into the client's accounts and infrastructure; nothing is held hostage in a vendor black box. Training exists so the client's own people can carry it after handover.
4. **Sovereignty is structural.** EU hosting and data handling are stated as engineering facts with specifics, never as a compliance badge.
5. **Speak operator, not vendor.** Describe the work in the client's own vocabulary before naming any technology.
6. **Breadth is one team, not a menu.** The range is credible only because the same small team carries every direction; never present it as a service catalogue with separate departments.


## Decisions of 2026-08-23

These supersede anything above that conflicts with them.

### The product is the audit

There is no lead direction. Websites, custom software, automation, integrations and AI reception are equal, and the thing being sold is the diagnosis: describe where it hurts, we quantify it and close it. Everything else is evidence that we can close whatever the audit finds.

### Outreach is researched, the site is branched

Prospects are found and researched individually, and the concrete hook differs per prospect. Building a landing page per offer would produce a dozen thin pages, so instead the **diagnostic is the entry point for cold traffic**, opened directly on the prospect's trade with `?b=<branch>` (`dental`, `salon`, `auto`, `other`). The home page serves referrals and self-arrivals only.

### The home page carries one line

Four sections, not nine: hero, friction, process, contact. `Engagement`, `Faq`, `SecurityAndOwnership` and `Team` were removed because `/process`, `/questions`, `/data-ownership` and `/studio` already carry them — the overload was literal duplication, and deleting it removed no content from the site.

The four-direction tab panel went too. It was a department menu, which principle 6 forbids; it required the reader to name their own problem before showing them anything, which is the assumption the diagnostic exists to remove; it hid three quarters of the range behind clicks, defeating the only reason it existed; and the hero already states the range in one sentence. The catalogue lives on `/services`, one entry per row, every chain visible at once.

### The diagnostic asks facts, not estimates

Owners do not know how many hours they lose, so the old hours-per-month model was built on invented input. Every question is now an observable fact in the reader's own trade vocabulary, and the output is **lost enquiries a month, and what they are worth**. Three assumptions are printed on screen rather than buried: 21 working days, one in five recovered enquiries becoming a client, and an overlap discount because the same enquiry is frequently lost twice.

### No prices

Subscription, one-off and support work all exist, but no price or package appears on the site yet.

### The diagnostic is the proof

With no case studies, logos or metrics, the diagnostic is the only thing on the site that does work rather than describing it. It is the primary evidence, and the ban on invented social proof stands.

### One visual language

The patch field in the hero is the only original element on the site, and it appeared exactly once. It becomes the language of the whole page — connections, signal, state — replacing card grids of promises.
