/** Prototype switches. */

/** Results load this many at a time. */
export const PAGE_SIZE = 12;

/** Simulated network delay for the next batch, in ms. */
export const LOAD_DELAY_MS = 900;

/**
 * Leasing contact module variants (estate page and Japan property detail), picked with ?contacts=: "nophoto" (the
 * same people without headshots) or "team" (no individuals: one leasing team contact with an Enquire button).
 */
export type ContactsVariant = "people" | "nophoto" | "team";
export const contactsVariant = (v?: string): ContactsVariant => (v === "nophoto" || v === "team" ? v : "people");
