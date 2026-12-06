/**
 * /jp/portfolio: Japan portfolio overview copy, verbatim from Key wireframes R2_local_PortfolioOverview-Japan
 * (1347:60557; mobile 1347:60556).
 */
import type { FeatureBandAction } from "@/components/sections/blocks/FeatureBand";
import type { BentoAccordionProps } from "@/components/sections/carousels/BentoAccordion";
import type { LocalKeyStatsProps } from "@/components/sections/local/LocalKeyStats";
import type { LocalPropertyCardData } from "@/components/sections/local/LocalPropertyCards";
import type { CountryMapView } from "@/components/sections/local/CountryToggleMap";
import type { MapStat } from "@/components/sections/map/types";
import { PORT_CASE_STUDY_BAND, PORT_INTRO } from "@/data/site/pages/portfolio";
import { JP, JP_AUM_FOOTNOTE } from "./shared";

/** 1110:63780 (the group intro copy, as drawn) */
export const JP_PORT_INTRO = PORT_INTRO;

/** 1110:63794 "We span" */
export const JP_PORT_MAP_STATS: MapStat[] = [
  { value: "4", label: "Regions" },
  { value: "6", label: "Property types" },
  { value: "83", label: "Properties under management" },
  { value: "136", label: "Total assets" },
];
/** The map's call-outs (1110:63817–63820) */
export const JP_PORT_MAP_REGIONS = ["Kanto Region", "Kansai Region", "Chubu Region", "Fukuoka Region"];

/** "Our asset classes" (1292:60751): the group bento, linked to the local pages */
export const JP_PORT_OUR_ASSETS: BentoAccordionProps = {
  description:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  tiles: [
    {
      id: "industrial",
      title: "Industrial and logistics",
      links: [
        { label: "Properties", href: JP.properties },
        { label: "Developments", href: JP.developments },
      ],
    },
    { id: "data-centres", title: "Data centres", href: JP.dataCentres },
    { id: "infrastructure", title: "Adjacent infrastructure", href: null },
  ],
  currentHref: JP.portfolio,
};

/** "Key stats / opt 3" 1290:29645 */
export const JP_PORT_STATS: LocalKeyStatsProps = {
  title: "Scale that delivers",
  sub: "A leading platform with the scale, expertise and local presence to create value across Asia-Pacific.",
  link: { label: "Explore our global portfolio", href: "/portfolio" },
  stats: [
    { value: "US $30.7B", label: "Total assets under management", sup: 1 },
    { value: "14.9m sqm", label: "Gross floor area" },
    { value: "3.5m sqm", label: "Development pipeline" },
    { value: "100+", label: "In-house experts" },
  ],
  footnotes: [JP_AUM_FOOTNOTE],
};

/** 1290:29636 */
export const JP_PORT_FEATURED_HEADING = {
  title: "Featured properties and Development",
  link: { label: "Explore our properties", href: JP.properties },
};

/** Carousel 1110:63946: the group case-study band, "Explore our capabilities" to the local page */
export const JP_PORT_CASE_STUDY_BAND: { title: string; body: string; actions: FeatureBandAction[] } = {
  ...PORT_CASE_STUDY_BAND,
  actions: [
    { label: "View case study", href: null },
    { label: "Explore our capabilities", href: JP.provenCapability, variant: "secondary" },
  ],
};

/* ---------------------------------------------------------------------------------------------------------
 * /jp/portfolio/australia: the local portfolio overview for a market with states (R2_local_PortfolioOverview
 * 1347:60550; mobile 1347:60551, New Zealand map state 1806:23163), drawn for Australia in the local frame.
 * Sections the Japan overview shares keep the Japan data, as drawn.
 * ------------------------------------------------------------------------------------------------------- */

/** I1110:64839 "We span" */
export const AU_PORT_MAP_STATS: MapStat[] = [
  { value: "5", label: "States" },
  { value: "1", label: "Region" },
  { value: "195", label: "Properties under management" },
  { value: "A$22.9B", label: "Total assets" },
];

/** The Australia / New Zealand map (call-outs as drawn on desktop; region rows as drawn on mobile) */
export const AU_PORT_MAP_VIEWS: CountryMapView[] = [
  {
    label: "Australia",
    src: "/local/australia-map.png",
    mobileSrc: "/local/australia-map-mobile.png",
    regions: ["Queensland", "New South Wales", "Victoria", "South Australia", "Western Australia"],
    regionDetail: "AUM A$X.XB, Development pipeline A$X.XB",
  },
  { label: "New Zealand", mobileSrc: "/local/new-zealand-map-mobile.png", regions: ["Auckland"] },
];

/** "Featured cards" 1110:64875: a carousel of the drawn Australian cards (repeated, as drawn); property pages are inert */
const AU_CARDS: LocalPropertyCardData[] = [
  { country: "Australia", status: "Available now", title: "Mascot Logistics Estate", type: "Industrial", size: "8,921,59sqm", href: null },
  { country: "Australia", status: "Available now", title: "Chullora Corporate Park", type: "Warehouse", size: "941-1,162 sqm", href: null },
  { country: "Australia", status: "Under development", title: "Birmingham Industry Park", type: "Logistics", size: "5,539-13,850 sqm", href: null },
];
export const AU_PORT_FEATURED: { title: string; link: { label: string; href: string | null }; cards: LocalPropertyCardData[] } = {
  title: "Featured properties and Development",
  link: { label: "Explore our properties", href: "/properties" },
  cards: [...AU_CARDS, ...AU_CARDS],
};
