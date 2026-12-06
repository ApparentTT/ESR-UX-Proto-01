/**
 * Page-only copy for /portfolio/adjacent-infrastructure: Group_AdjacentInfrastructure (Figma 2276:815, mob 2184:24265),
 * verbatim, placeholders included. The bento, latest cards and FAQ are shared (bentoAccordion.ts, latest.ts, documents.ts).
 */
import type { SplitBlockCta } from "@/components/sections/blocks/SplitBlock";
import type { ValueCardItem } from "@/components/sections/infocards/ValueCards";
import type { FundCardsProps } from "@/components/sections/infocards/FundCards";

const LOREM =
  "Lorem ipsum dolor sit amet consectetur. Id bibendum proin auctor eget. Rutrum nibh augue a quis a diam nisl egestas. Cras quis aliquet diam augue tincidunt egestas nec odio venenatis. Nunc platea dui lectus non vitae cursus dictum.";

/** Hero 2184:23607 */
export const AI_INTRO = {
  title: "Adjacent infrastructure",
  body: `[Definition and positioning] ${LOREM}`,
};

/** OurPurpose 2187:26653: image left, text right */
export const AI_ROLE = {
  title: "Role of Adjacent Infrastructure",
  body: "[How Adjacent Infrastructure supports and complements the broader organisation]",
};

const VALUE_DESCRIPTION = "[Value description to be supplied by ESR]";

/** OurValues 2187:26727 */
export const AI_VALUES: { title: string; sub: string; items: ValueCardItem[] } = {
  title: "Our values",
  sub: "The values that guide how we work with our customers, our partners and each other.",
  items: ["Value 01", "Value 02", "Value 03", "Value 04"].map((title) => ({ title, description: VALUE_DESCRIPTION })),
};

/** Intro — 50/50 2187:26831 */
export const AI_FUND_MANDATE = {
  title: "Fund mandate",
  paragraphs: [`[Statement about goals of the fund] ${LOREM}`, LOREM],
};

/** FlagshipFunds 2187:26858: the businesses in the fund; their sites are not part of the prototype (inert) */
export const AI_FUND_ASSETS: FundCardsProps = {
  title: "Assets within the fund",
  bg: "surface",
  id: "assets-within-the-fund",
  funds: [1, 2, 3].map(() => ({
    name: "Business name",
    meta: "[Description of what the business does]",
    stats: [],
    cta: { label: "Explore [business name]", href: null },
  })),
};

/** Blocks - Structure 2187:26840: text left, image right */
export const AI_INVEST: { title: string; body: string; cta: SplitBlockCta } = {
  title: "Invest with ESR",
  body: "[Description about Invest with ESR]",
  cta: { label: "Learn more", href: "/investors" },
};

/** Blocks - Structure 2184:26146: link out to the group leadership page */
export const AI_LEADERSHIP: { title: string; body: string; cta: SplitBlockCta } = {
  title: "Our Leadership",
  body: "[Description about leadership]",
  cta: { label: "Meet our full leadership team", href: "/about/leadership" },
};
