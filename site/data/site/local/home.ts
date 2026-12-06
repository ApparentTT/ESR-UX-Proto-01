/**
 * /jp: Japan local homepage copy, verbatim from Key wireframes R2_Local_homepage_>10Properties (1347:52640;
 * mobile 1347:52641). Sections the group homepage shares (Who we are) keep the group copy, as drawn;
 * "Our asset classes" is the local Portfolio bento (JP_PORT_OUR_ASSETS).
 */
import type { MediaCardData } from "@/components/sections/cards/MediaCard";
import type { NewsCardData } from "@/components/sections/cards/NewsCard";
import type { LocalKeyStatsProps } from "@/components/sections/local/LocalKeyStats";
import type { LocalPropertyCardData } from "@/components/sections/local/LocalPropertyCards";
import { HOME_WHO_WE_ARE } from "@/data/site/pages/home";
import { JP, JP_AUM_FOOTNOTE } from "./shared";

export const JP_HOME_HERO = {
  title: "[Japan heading] New economy assets, REITs and asset management across the group",
  sub: "Vorem ipsum dolor sit amet, consectetur adipiscing elit.",
};

/** 1110:53366 */
export const JP_HOME_WHO_WE_ARE = HOME_WHO_WE_ARE;

/**
 * "Key stats / opt 2" (1110:53502). The toggle shows Local (Japan) first and by default, with the drawn local
 * figures; the Group figures are indicative until ESR supplies them.
 */
export const JP_HOME_STATS: LocalKeyStatsProps = {
  title: "Scale that delivers",
  sub: "A leading platform with the scale, expertise and local presence to create value across Asia-Pacific.",
  link: { label: "Explore our portfolio", href: JP.portfolio },
  stats: {
    group: [
      { value: "US $31.8B", label: "Total assets under management", sup: 1 },
      { value: "4.7m sqm", label: "Gross floor area" },
      { value: "2.1m sqm", label: "Development pipeline" },
      { value: "1,900+", label: "In-house experts" },
    ],
    local: [
      { value: "US $31.8B", label: "Total assets under management", sup: 1 },
      { value: "4.7m sqm", label: "Gross floor area" },
      { value: "XX sqm", label: "Development pipeline" },
      { value: "XX", label: "In-house experts" },
    ],
  },
  footnotes: [JP_AUM_FOOTNOTE],
};

/** 1110:53380 */
export const JP_HOME_FEATURED_HEADING = "Featured properties";

/** 1110:53530 */
export const JP_HOME_LATEST_HEADING = {
  title: "The latest from Japan",
  sub: "Quis nis ullarper vestibulum eros. Suspendisse lacus lectus molestie id et, nibh tellus in.",
  link: { label: "Explore the latest", href: JP.news },
};

/** 1110:53538: each card opens its own local article page (data/site/news-detail.ts) */
export const JP_HOME_LATEST: NewsCardData[] = [
  {
    date: "1 July 2026",
    meta: "Press release · Japan",
    title: "ESR and Mitsubishi Estate Asia expand partnership to develop A$700 million luxury logistics facility in Western Sydney.",
    href: "/jp/news/latest-1",
  },
  { date: "1 July 2026", meta: "Case study · Japan", title: "Borem ipsum dolor sit amet, consectetur adipiscing elit.", href: "/jp/news/latest-2" },
  {
    date: "8 April 2026",
    meta: "Press release · Japan",
    title: "ESR expands investment partnership with TPG Asia Real Estate in the Japanese logistics asset sector.",
    href: "/jp/news/latest-3",
  },
  {
    date: "3 March 2026",
    meta: "Press release · Japan",
    title: "ESR is reimagining a leading logistics facility in Yokohama as the venue for \"Red Bull Tokyo Drift 2026\"",
    href: "/jp/news/latest-4",
  },
];

/** 1110:53600 + 1110:53606 */
export const JP_HOME_EXPLORE_HEADING = "Explore more about us";
export const JP_HOME_EXPLORE_CARDS: MediaCardData[] = [
  { title: "About us", body: "Description", href: JP.about },
  { title: "Our people", body: "Description", href: null },
];

/* ---------------------------------------------------------------------------------------------------------
 * /jp/small-market: the local homepage template for a market with fewer than 10 properties
 * (R2_Local_homepage_<10Properties 2276:814; mobile 1806:22059), drawn for Greater China and kept verbatim.
 * No property search bar: the utility bar's "Find properties" goes to the property search, and the
 * market's few properties show as a carousel.
 * ------------------------------------------------------------------------------------------------------- */

/** 1806:21782 */
export const SMALL_HOME_HERO = {
  title: "Greater China",
  sub: "Worem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus.",
};

/** 1987:23198 + 1987:23199: property pages are not part of the prototype for this market (inert) */
export const SMALL_HOME_PROPERTIES: { title: string; cards: LocalPropertyCardData[] } = {
  title: "Properties",
  cards: [
    { country: "China", status: "Available now", title: "Taicang Dongyouyue Industrial Park, Suzhou, Jiangsu Province", type: "Industrial", size: "227,266 sqm", href: null },
    { country: "China", status: "Available now", title: "Shanghai Qingpu Logistics Park, Shanghai", type: "Logistics", size: "92,803 sqm", href: null },
    { country: "Hong Kong", status: "Available now", title: "Kwai Chung Logistics Centre, Kwai Chung, Hongkong SAR", type: "Logistics", size: "55,245 sqm", href: null },
    { country: "China", status: "Available now", title: "Daling Vehicle Logistics Park, Gongzhuling, Jilin Province", type: "Logistics", size: "~118,500 sqm", href: null },
  ],
};

/** "Key stats / opt 3" (1806:21834): the same figures as the Japan homepage */
export const SMALL_HOME_STATS: LocalKeyStatsProps = JP_HOME_STATS;

/** 1806:21960 */
export const SMALL_HOME_LATEST_HEADING = {
  title: "The latest from Greater China",
  sub: "Quis nis ullarper vestibulum eros. Suspendisse lacus lectus molestie id et, nibh tellus in.",
  link: { label: "Explore the latest", href: JP.news },
};

/** 1806:21968: articles of another market's site (inert) */
export const SMALL_HOME_LATEST: NewsCardData[] = [
  { date: "6 August 2026", meta: "Press release · Greater China", title: "ESR Exceeds US$2 Billion Refinancing Target as Lenders Back Long-Term Growth Strategy", href: null },
  { date: "15 May 2026", meta: "Case study · Greater China", title: "Building core logistics that endures", href: null },
  { date: "15 May 2026", meta: "News · Greater China", title: "ESR appoints Justin Gabbani as  Head of Group Fund Management", href: null },
];
