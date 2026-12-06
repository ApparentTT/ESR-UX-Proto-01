/**
 * INV §5 "Flagship funds by product type" and the Japan page's "Our funds in Japan" (B29 FundCards), verbatim.
 * "View fund" (and the whole card) opens the placeholder fund detail page (see data/site/funds.ts).
 */
import type { FundCardsProps } from "@/components/sections/infocards/FundCards";
import { FLAGSHIP_FUNDS, FLAGSHIP_FUNDS_HEAD, JP_FUNDS, JP_FUNDS_HEAD } from "@/data/site/funds";

export const INV_FLAGSHIP_FUNDS: FundCardsProps = {
  ...FLAGSHIP_FUNDS_HEAD,
  funds: FLAGSHIP_FUNDS,
};

export const JP_FLAGSHIP_FUNDS: FundCardsProps = {
  ...JP_FUNDS_HEAD,
  funds: JP_FUNDS,
};
