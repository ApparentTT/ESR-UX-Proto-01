/**
 * Page-only copy for /portfolio/developments (DEV), verbatim from portfolio-developments.md.
 * Shared section data (process steps, stats, map, case studies, bento, FAQ...) lives in the data/site
 * modules of each component family; "Invest with ESR" is shared with PORT/PROP (data/site/pages/portfolio.ts).
 */
import type { FeatureBandAction } from "@/components/sections/blocks/FeatureBand";
import type { MapRegion } from "@/components/sections/map/types";
import { MAP_REGIONS } from "@/data/site/markets";

/** DEV §1 */
export const DEV_INTRO = {
  title: "Development",
  body: "We design and build industrial and logistics facilities across Asia Pacific, from first plan to first day of operation. Global experience, local expertise, and a pipeline built around where our customers are heading next.",
  /** heroCta: the flow board draws an arrow from this hero back to Portfolio overview */
  cta: { label: "Explore our portfolio", href: "/portfolio" },
};

/** DEV §5a */
export const DEV_CASE_STUDIES_HEADING = "Development case studies";

/** DEV §8 "Featured sustainability stories" text carousel (slides 2-3 repeat slide 1, as designed) */
export const DEV_STORIES_BAND: { title: string; body: string; actions: FeatureBandAction[] } = {
  title: "Featured sustainability stories",
  body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  actions: [{ label: "Learn more", href: "/sustainability/case-studies" }],
};

/**
 * DEV §4 "Selected market stats" (Group_Developments 1938:21990): a selected market shows its development figures
 * (placeholders) in place of the portfolio card lines.
 */
export const DEV_MARKET_FACTS = ["XX Development  ·  XX sqm pipeline GFA", "XX completed  ·  XX in delivery"];
export const DEV_MAP_REGIONS: MapRegion[] = MAP_REGIONS.map((r) => ({
  ...r,
  markets: r.markets.map((m) => ({ ...m, facts: DEV_MARKET_FACTS })),
}));
