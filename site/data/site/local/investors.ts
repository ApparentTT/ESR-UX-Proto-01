/**
 * Page-only copy for /jp/investors: Local_InvestWithESR — Japan (Figma 1990:23480, mob 1990:23845), verbatim.
 * Track record, product suite and funds live with their group counterparts (trackRecord.ts, productSuite.ts,
 * flagshipFunds.ts / funds.ts); the investors logo strip is the group one.
 */
import type { NewsCardData } from "@/components/sections/cards/NewsCard";

/** 1990:23505 */
export const JP_INV_INTRO = {
  title: "Invest with ESR in Japan",
  body: "We manage capital for domestic and global investors across Japan’s logistics market, from Greater Tokyo to Kansai, Chubu and Kyushu.",
};

/** 1990:23696 */
export const JP_INV_LATEST_HEADING = {
  title: "The latest from ESR Japan",
  sub: "Fund news, capital raises and market updates from our Japan team.",
  link: { label: "Explore the latest", href: "/jp/news" },
};

/** 1990:23704: each card opens its own local article page (data/site/news-detail.ts) */
export const JP_INV_LATEST: NewsCardData[] = [
  { date: "1 July 2026", meta: "Press release  ·  Group", title: "Fund close announcement placeholder", href: "/jp/news/investors-latest-1" },
  { date: "1 July 2026", meta: "Thought leadership  ·  Group", title: "Market outlook placeholder", href: "/jp/news/investors-latest-2" },
  { date: "1 July 2026", meta: "Case study  ·  Japan", title: "Norem ipsum dolor sit amet consectetur", href: "/jp/news/investors-latest-3" },
  { date: "1 July 2026", meta: "News · Japan", title: "Norem ipsum dolor sit amet consectetur", href: "/jp/news/investors-latest-4" },
];

/** 1990:23802 (fields are the Forms agent's: the drawn form adds Company and Mobile number) */
export const JP_INV_FORM = {
  title: "Enquire about investing with ESR in Japan",
  body: "Tell us what you’re looking for and our Japan capital partnerships team will come back to you.",
};
