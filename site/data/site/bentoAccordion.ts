/**
 * "Our asset classes" module content (Figma 1455:42800; every instance shares the heading, BENTO_HEADING): PORT §3, DEV §6, DC §8 and the fund page.
 * Industrial and logistics opens with the Properties and Developments cards; Data centres and Adjacent infrastructure open
 * with the section lorem and "Explore now".
 */
import type { BentoAccordionProps, BentoTile } from "@/components/sections/carousels/BentoAccordion";

export const BENTO_TILES: BentoTile[] = [
  {
    id: "industrial",
    title: "Industrial and logistics",
    links: [
      { label: "Properties", href: "/portfolio/properties" },
      { label: "Developments", href: "/portfolio/developments" },
    ],
  },
  {
    id: "data-centres",
    title: "Data centres",
    href: "/portfolio/data-centres",
  },
  { id: "infrastructure", title: "Adjacent infrastructure", href: "/portfolio/adjacent-infrastructure" },
];

const LOREM_2 =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur.";
const LOREM_4 =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";

/** PORT §3 */
export const PORT_OUR_ASSETS: BentoAccordionProps = {
  description: LOREM_2,
  tiles: BENTO_TILES,
  currentHref: "/portfolio",
};

/** PROP §8 (R2_Group_Properties 1698:21152): replaces "Explore our portfolio"; the page's own Properties sub-card is left out */
export const PROP_OUR_ASSETS: BentoAccordionProps = {
  description: LOREM_4,
  tiles: BENTO_TILES,
  currentHref: "/portfolio/properties",
  hideHref: "/portfolio/properties",
};

/** DEV §6: the page's own Developments sub-card is left out */
export const DEV_WHAT_WE_DEVELOP: BentoAccordionProps = {
  description: LOREM_4,
  tiles: BENTO_TILES,
  currentHref: "/portfolio/developments",
  hideHref: "/portfolio/developments",
};

/**
 * DC §8 (Figma 2188:47097): the page's own Data centres tile is left out; Adjacent infrastructure is featured
 * (the wide tile, open) and Industrial and logistics, with its Properties and Developments cards, sits on the right.
 */
export const DC_EXPLORE_PORTFOLIO: BentoAccordionProps = {
  description: LOREM_4,
  tiles: [
    { ...BENTO_TILES[2], exploreLabel: "Explore Adjacent infrastructure" },
    BENTO_TILES[0],
  ],
  currentHref: "/portfolio/data-centres",
};

/**
 * Adjacent infrastructure §7 (Figma 2184:26441): as on DC, the page's own tile is left out (client feedback round);
 * Industrial and logistics, with its Properties and Developments cards, is open and Data centres sits on the right.
 */
export const AI_OUR_ASSETS: BentoAccordionProps = {
  description: LOREM_2,
  tiles: [BENTO_TILES[0], BENTO_TILES[1]],
  currentHref: "/portfolio/adjacent-infrastructure",
};

/** Fund detail (Figma 1246:27945): no tile is the current page */
export const FUND_EXPLORE_PORTFOLIO: BentoAccordionProps = {
  description: LOREM_4,
  tiles: BENTO_TILES,
};
