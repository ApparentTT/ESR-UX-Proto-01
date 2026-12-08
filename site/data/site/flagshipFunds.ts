/**
 * INV §5 "Flagship funds by product type" (six product types, FlagshipFundCarousel) and the Japan page's "Our funds
 * in Japan" (B29 FundCards, where "View fund" and the whole card open the placeholder fund detail page). See
 * data/site/funds.ts.
 */
import type { FundCardsProps } from "@/components/sections/infocards/FundCards";
import { FLAGSHIP_ENQUIRE, FLAGSHIP_FUNDS_HEAD, FLAGSHIP_PRODUCT_TYPES, JP_FUNDS, JP_FUNDS_HEAD } from "@/data/site/funds";

export const INV_FLAGSHIP_FUNDS = {
  ...FLAGSHIP_FUNDS_HEAD,
  types: FLAGSHIP_PRODUCT_TYPES,
  enquireLabel: FLAGSHIP_ENQUIRE,
};

export const JP_FLAGSHIP_FUNDS: FundCardsProps = {
  ...JP_FUNDS_HEAD,
  funds: JP_FUNDS,
};
