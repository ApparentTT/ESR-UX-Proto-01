/**
 * Investor fund content (INV `investors.md` §4c, §5; inventory B28, B29), verbatim.
 * Flagship fund names link to the placeholder fund detail page (/investors/funds/[slug], Japan cards
 * /jp/investors/funds/[slug]; Figma "Fund Detail" 1289:101635); REIT sites are external, so they stay inert.
 * "Strategy  ·  Region" and "Market  ·  Exchange" lines keep the wireframe's two spaces either side of the dot.
 */
import type { ContactEnquiryFormProps } from "@/components/sections/forms/ContactEnquiryForm";
import { INVESTOR_ENQUIRY_SUCCESS, OPT_IN_COPY } from "@/components/sections/forms/formPresets";

/** Fund detail route for a slug */
export const fundHref = (slug: string) => `/investors/funds/${slug}`;

/* ---------------------------------------------------------------------------------------------
 * INV §5 "Flagship funds by product type" (B29 FundCards, Figma FlagshipFunds 973:14218) and the
 * Japan local page's "Our funds in Japan" (1990:23623)
 * ------------------------------------------------------------------------------------------- */

export type FlagshipFund = {
  name: string;
  /** The funds of this product type, one line */
  meta: string;
  stats: { value: string; label: string }[];
  cta: { label: string; href: string | null };
};

export const FLAGSHIP_FUNDS_HEAD = {
  title: "Flagship funds by product type",
  sub: "How our product suite maps to the funds we manage.",
};

/**
 * INV §5 as six product types in the order of the product suite, shown as a carousel (client feedback round). Each
 * card lists its funds: a named fund links to the placeholder fund detail page of its product type; bracketed
 * placeholders and REITs (external sites) are inert; `href` left out is plain text. "Enquire" goes to the page's
 * investor enquiry form.
 */
export type ProductTypeFunds = {
  name: string;
  funds: { name: string; href?: string | null }[];
  stats: { value: string; label: string }[];
};

export const FLAGSHIP_ENQUIRE = "Enquire";

export const FLAGSHIP_PRODUCT_TYPES: ProductTypeFunds[] = [
  {
    name: "Core funds",
    funds: [
      { name: "Japan Income Fund", href: fundHref("core-funds") },
      { name: "Korea Core Fund", href: fundHref("core-funds") },
      { name: "Australia Core Fund", href: fundHref("core-funds") },
      { name: "[Fund name]", href: null },
    ],
    stats: [
      { value: "US$6.5bn", label: "AUM" },
      { value: "4", label: "Funds" },
    ],
  },
  {
    name: "REITs",
    funds: [
      { name: "ESR-REIT", href: null },
      { name: "ESR C-REIT", href: null },
      { name: "ESR Kendall Square REIT", href: null },
      { name: "Fortune REIT", href: null },
    ],
    stats: [
      { value: "US$XXbn", label: "Market cap" },
      { value: "4", label: "REITs" },
    ],
  },
  {
    name: "Value-add funds",
    funds: [{ name: "Pan-APAC Value Fund II", href: fundHref("value-add-funds") }],
    stats: [
      { value: "US$1.5bn", label: "Target raise" },
      { value: "1", label: "Fund" },
    ],
  },
  {
    name: "Development funds",
    funds: [
      { name: "EADP fund series", href: fundHref("development-funds") },
      { name: "RJLF fund series", href: fundHref("development-funds") },
    ],
    stats: [
      { value: "US$XXbn", label: "Fund size" },
      { value: "2", label: "Fund series" },
    ],
  },
  {
    name: "Co-investments and clubs",
    funds: [
      { name: "[Club name]", href: null },
      { name: "[Co-investment name]", href: null },
    ],
    stats: [
      { value: "US$XXbn", label: "AUM" },
      { value: "X", label: "Mandates" },
    ],
  },
  {
    name: "Separately managed accounts (SMAs)",
    funds: [{ name: "[Mandate details shared on request]" }],
    stats: [
      { value: "US$XXbn", label: "AUM" },
      { value: "X", label: "Mandates" },
    ],
  },
];

/** Japan funds: their detail pages use the Japan local shell (/jp/investors/funds/[slug]) */
export const jpFundHref = (slug: string) => `/jp/investors/funds/${slug}`;
const viewJpFund = (slug: string) => ({ label: "View fund", href: jpFundHref(slug) });

export const JP_FUNDS_HEAD = {
  title: "Our funds in Japan",
  sub: "The Japan funds we manage, grouped by product type.",
};

export const JP_FUNDS: FlagshipFund[] = [
  {
    name: "Core funds",
    meta: "Japan Income Fund · [Japan core mandate]",
    stats: [
      { value: "¥XXXbn", label: "AUM" },
      { value: "X", label: "Funds" },
    ],
    cta: viewJpFund("core-funds"),
  },
  {
    name: "Development funds",
    meta: "RJLF fund series",
    stats: [
      { value: "¥XXXbn", label: "Fund size" },
      { value: "X", label: "Fund series" },
    ],
    cta: viewJpFund("development-funds"),
  },
  {
    name: "Value-add funds",
    meta: "[Japan value-add fund]",
    stats: [
      { value: "¥XXbn", label: "Target raise" },
      { value: "1", label: "Fund" },
    ],
    cta: viewJpFund("value-add-funds"),
  },
];

/* ---------------------------------------------------------------------------------------------
 * INV §4c "Our listed REITs" (B28 LinkTileGrid `reit`)
 * ------------------------------------------------------------------------------------------- */

export type ListedReit = { name: string; meta: string; href: string | null };

export const REITS_LABEL = "Our listed REITs";

/** The four drawn REITs (group and Japan pages), one row from 1280. */
export const REITS: ListedReit[] = [
  { name: "ESR-REIT", meta: "Singapore  ·  SGX", href: null },
  { name: "ESR C-REIT", meta: "China  ·  SSE", href: null },
  { name: "ESR Kendall Square REIT", meta: "South Korea  ·  KOSPI", href: null },
  { name: "Fortune REIT", meta: "Hong Kong  ·  HKEX", href: null },
];

/* ---------------------------------------------------------------------------------------------
 * Fund detail (Figma "Fund Detail" 1289:101635 / mob 1289:101636), placeholder wireframe content.
 * Statically generated for every flagship fund card (group and Japan); the drawn content is the same for each.
 * ------------------------------------------------------------------------------------------- */

export type FundPage = { slug: string; name: string };

const slugOf = (href: string | null) => href?.split("/").pop() ?? "";

/** Group fund pages (/investors/funds/[slug]), one per product type the flagship cards link to; the drawn page reads "[Fund name]" whichever link opened it */
export const FUND_PAGES: FundPage[] = [
  { slug: "core-funds", name: "Core funds" },
  { slug: "development-funds", name: "Development funds" },
  { slug: "value-add-funds", name: "Value-add funds" },
];

/** Japan fund pages (/jp/investors/funds/[slug]) */
export const JP_FUND_PAGES: FundPage[] = JP_FUNDS.map((f) => ({ slug: slugOf(f.cta.href), name: f.name }));

/** FundOverview + KeyStats copy, verbatim */
export const FUND_DETAIL = {
  tags: ["Core and core plus", "Industrial and logistics", "Formed [year]"],
  mandate:
    "[Investment mandate and objective, to be supplied by ESR investment management. One short paragraph on what the fund invests in, where, and what it is trying to achieve for investors.]",
  statsTitle: "Key stats",
  stats: [
    { value: "US $XXm", label: "Equity commitment" },
    { value: "XX%", label: "ESR co-investment" },
    { value: "XX", label: "Properties" },
    { value: "XX%", label: "Occupancy" },
  ],
  statsNote: "Figures as at [date]. Fund performance is not a reliable indicator of future performance.",
  /** H1 as drawn (placeholder for every fund) */
  name: "[Fund name]",
  /** FundAssets (1937:26413): three asset image cards */
  assetsTitle: "Assets in this fund",
  assets: [
    { name: "[Asset name]", meta: "[Location] · [Asset type]" },
    { name: "[Asset name]", meta: "[Location] · [Asset type]" },
    { name: "[Asset name]", meta: "[Location] · [Asset type]" },
  ],
};

/** The drawn InvestorEnquiryForm (1246:27684, Forms Journey 07): First / Last name, Company, Email, Message, opt-in */
export const FUND_ENQUIRY_FORM: ContactEnquiryFormProps = {
  title: "Investor enquiry",
  body: "Tell us what you are looking for and our capital partnerships team will come back to you.",
  optIn: OPT_IN_COPY,
  prefs: [{ scope: "group", topic: "news" }],
  submitLabel: "Submit",
  success: INVESTOR_ENQUIRY_SUCCESS,
};
