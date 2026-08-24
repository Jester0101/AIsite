/**
 * The diagnostic asks only what an owner already knows.
 *
 * The previous version asked people to rate how often friction happened and
 * how many hours it cost. Owners do not hold that number, so they invented
 * one, and an invented input cannot produce a number worth acting on. Every
 * question here is instead a fact about their business: who picks up at
 * 19:40, what a Saturday enquiry meets, whether anyone ever calls back. The
 * arithmetic is ours; the facts are theirs.
 *
 * Branch first, then ask. A dental practice and a garage lose enquiries for
 * the same structural reason and describe it in completely different words,
 * and the words are what make a question answerable.
 */

/** One way enquiries leak out of a business. */
export type DiagnosticLeak = {
  id: string;
  /** A situation, not a rating. The reader recognises it or does not. */
  prompt: string;
  /**
   * `share` is the portion of incoming enquiries this answer loses. Options
   * run worst to best and every leak ends with an answer that loses nothing,
   * so a business that has this covered says so and the total stays honest.
   */
  options: { label: string; share: number }[];
  title: string;
  impact: string;
  inspect: string;
  fix: string;
  /** Slug of the service page that closes this leak. */
  service: string;
};

export type DiagnosticBranch = {
  /** Also the `?b=` value, so outreach can open the right branch directly. */
  id: string;
  label: string;
  note: string;
  leaks: DiagnosticLeak[];
};

export type DiagnosticContent = {
  branch: { prompt: string; note: string };
  branches: DiagnosticBranch[];
  volume: { prompt: string; note: string; options: { label: string; perDay: number }[] };
  value: { prompt: string; note: string; options: { label: string; amount: number }[] };
  back: string;
  progress: string;
  result: {
    marker: string;
    unit: string;
    lead: string;
    money: string;
    formula: string;
    factorEnquiries: string;
    factorDays: string;
    factorShare: string;
    factorClose: string;
    honesty: string;
    routes: string;
    none: string;
    noneLead: string;
    action: string;
    noneAction: string;
    reset: string;
  };
  impact: string;
  inspect: string;
  fix: string;
};

/**
 * Working days a month. Deliberately conservative: a low input can be argued
 * up by the reader, a high one only makes the whole number look sold.
 */
export const WORKING_DAYS = 21;

/** Assumed share of recovered enquiries that become clients. Printed on screen, never hidden. */
export const CLOSE_RATE = 0.2;

/**
 * Overlap discount. Leaks are not independent events: the call that rings out
 * at 19:40 is frequently the same enquiry that nobody follows up on, and
 * counting it in both places would inflate the total exactly where the reader
 * is least able to check us. A business answering worst-case to every
 * question lands near 40% rather than two thirds, which is a number an owner
 * can weigh instead of dismiss.
 */
const OVERLAP = 0.65;

/**
 * Leaks combine as probabilities rather than by addition, so honest answers
 * can never claim to lose more than everything, and the result is then
 * discounted for the enquiries counted twice.
 */
export function combinedShare(shares: number[]): number {
  const anyLeak = 1 - shares.reduce((kept, share) => kept * (1 - share), 1);
  return anyLeak * OVERLAP;
}

export { diagnosticContent } from "./diagnostic.locales";
