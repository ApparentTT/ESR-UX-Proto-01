/**
 * Wireframe notes for the design stage, shown in the Prototype panel's "Design notes" section on the matching
 * route. Keyed by pathname (no query string); a `[segment]` in a key matches any one path segment, e.g.
 * "/jp/property-tours/[tour]" matches every tour page. Routes with no notes show no section.
 */
const HOMEPAGE = ["Space report: make the download CTA stand out more in design."];

export const DESIGN_NOTES: Record<string, string[]> = {
  "/": HOMEPAGE,
  "/jp": HOMEPAGE,
  "/jp/small-market": HOMEPAGE,
  "/jp/sustainability": ["Programs progress bar (e.g. 4 of 10 completed) is a future version: show it once a market has completed 6 or more programs."],
  "/portfolio/adjacent-infrastructure": ["Our asset classes leaves out Adjacent infrastructure on its own page."],
  "/jp/property-tours/[tour]": [
    "Tour detail, registration and confirmation are HubSpot pages: logo-only header, no breadcrumbs. The ESR site can't show a 'Registered' state unless HubSpot's return link adds a success flag to the URL.",
  ],
};

const matches = (key: string, pathname: string) => {
  const k = key.split("/");
  const p = pathname.replace(/\/$/, "").split("/");
  return k.length === p.length && k.every((seg, i) => (seg.startsWith("[") && seg.endsWith("]") ? p[i] !== "" : seg === p[i]));
};

/** The notes for a route: an exact key first, then a key with [segments] */
export function designNotesFor(pathname: string | null): string[] {
  if (!pathname) return [];
  const exact = DESIGN_NOTES[pathname === "/" ? "/" : pathname.replace(/\/$/, "")];
  if (exact) return exact;
  return Object.entries(DESIGN_NOTES).find(([k]) => k.includes("[") && matches(k, pathname))?.[1] ?? [];
}
