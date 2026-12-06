/**
 * "Investment product suite" (Figma InvestmentProductSuite 1167:9960; Japan 1990:23601), verbatim: the six
 * product types and the "Listed vehicles" REITs panel. REIT tiles go to the REITs' own sites, so they are inert.
 * "REITs" links down to the panel (#product-suite-listed-reits).
 */
import type { ProductItem, ProductSuiteProps } from "@/components/sections/infocards/ProductSuite";
import { REITS } from "@/data/site/funds";

const DESC = "[Description from the funds deck]";

const PRODUCTS: ProductItem[] = [
  { title: "Core funds", description: DESC },
  { title: "REITs", description: DESC, link: { label: "See our listed REITs", href: "#product-suite-listed-reits" } },
  { title: "Value-add funds", description: DESC },
  { title: "Development funds", description: DESC },
  { title: "Co-investments and clubs", description: DESC },
  { title: "Separately managed accounts (SMAs)", description: DESC },
];

const LISTED_REITS: ProductSuiteProps["reits"] = {
  eyebrow: "Listed vehicles",
  title: "Our listed REITs",
  sub: "Traded on public stock exchanges. Each link opens the REIT’s own website.",
  items: REITS,
};

export const INV_PRODUCT_SUITE: ProductSuiteProps = {
  title: ["Investment", "product suite"],
  intro: "How our investment framework fits together. What we invest in, and the ways you can invest alongside us.",
  products: { label: "Our product suite", items: PRODUCTS },
  reits: LISTED_REITS,
};

/** /jp/investors */
export const JP_PRODUCT_SUITE: ProductSuiteProps = {
  ...INV_PRODUCT_SUITE,
  intro: "How our product suite is offered to investors in Japan. What we invest in, and the ways you can invest alongside us.",
};
