/**
 * Page-only copy for /about/proven-capability (CAP), verbatim from about-proven-capability.md.
 * The case-study listing is in data/site/caseStudies.ts and the contact CTA in data/site/offices.ts.
 * Featured properties and the Properties / Invest tiles are hidden in Figma (1289:114655) and not built.
 */
import type { MediaCardData } from "@/components/sections/cards/MediaCard";

/** CAP §1 (PageIntro default; the hidden button and image are not built) */
export const CAP_INTRO = {
  title: "Proven capability",
  body: "Case studies from every market we operate in, showing how we manage assets, work with customers, deliver Development and build for the long term.",
};

/** CAP "ExploreMore — two column" (1937:24163): two link cards */
export const CAP_EXPLORE_CARDS: MediaCardData[] = [
  { title: "Invest with ESR", body: "Description", href: "/investors" },
  { title: "View our portfolio", body: "Description", href: "/portfolio" },
];
