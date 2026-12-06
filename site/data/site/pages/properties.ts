/**
 * Page-only copy for /portfolio/properties (PROP), verbatim from R2_Group_Properties (Figma 1347:69174; mobile
 * 1347:69175). Shared section data (market carousel, quotes, logos, bento, FAQ) lives in the data/site modules of
 * each component family; the intro copy and "Invest with ESR" are shared with PORT (data/site/pages/portfolio.ts).
 */
import type { MarketCarouselProps } from "@/components/sections/carousels/MarketCarousel";
import type { SpaceReportBandProps } from "@/components/sections/property/SpaceReportBand";
import { PROP_MARKET_CAROUSEL } from "@/data/site/marketCarousel";

/** §2 intro CTA (1110:70411): one primary button back to the portfolio overview */
export const PROP_INTRO_CTA = { label: "Explore our portfolio", href: "/portfolio" };

/** §3 heading + its secondary CTA into the property search (1110:67461) */
export const PROP_EXPLORE = {
  title: "Explore our properties around the world",
  sub: "Quis nis ullarper vestibulum eros. Suspendisse lacus lectus molestie id et, nibh tellus in.",
  cta: { label: "Search available properties", href: "/properties/search?avail=now" },
};

/** §4 "Featured cards" (1110:67467): the pill reads "View available space" (each market's own site: inert) */
export const PROP_MARKETS: MarketCarouselProps = {
  ...PROP_MARKET_CAROUSEL,
  cta: { label: "View available space", href: null },
};

/** "Space Report — Band" (2188:38355): the report opens outside the site (inert) */
export const SPACE_REPORT_BAND: SpaceReportBandProps = {
  title: "Stay up to date on vacancies",
  link: { label: "Download our space report", href: null },
};
