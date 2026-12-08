/**
 * Local market site navigation (Japan, under /jp), from the Figma section "Local Navigation" (672:25982):
 * Local_homepage 672:25983 (closed header), Local_Our portfolio 672:25986, Local_Investors 672:26224,
 * Local_ESG 672:26471, Local_News 672:26333, Local_About 672:26562, the local market panel 672:26096 and
 * the mobile frames beside them (718:853, 718:936, 719:1061, 719:1328, 719:1454, 719:1563).
 *
 * The frames are drawn for Australia and New Zealand. The Japan versions of the same header (Key wireframes
 * R2_Local_homepage_>10Properties 1347:52640, R2_local_PortfolioOverview-Japan 1347:60557) swap in the
 * market name, so this file does the same ("Australia" and "Aus & NZ" read "Japan"). Per-market figures are
 * placeholders ("XX") and the two Australian fund names are "[Fund name]" until ESR Japan supplies them.
 * Everything else is verbatim (Figma leading and trailing spaces trimmed); where a mobile frame's copy
 * differs from the desktop frame it is kept per breakpoint, as drawn.
 *
 * Links go to the local pages under /jp, to the ESR Japan property search (/properties), or, where the
 * design marks a link as leaving the site (Data centres, open_in_new), to the ESR Group page. "Stay up to date
 * on vacancies" (added from review feedback) goes to the group page the same way. Adjacent infrastructure has its own
 * website ("Visit site", as in the group menu; inert in the prototype).
 * href: null renders an inert link ("not part of the prototype" notice).
 */

import { GROUP_LANGUAGES, INDUSTRIAL_GROUP, JOB_ALERTS_HREF, caseStudiesBlock } from "@/config/nav";
import type {
  CaseStudiesBlock,
  GlanceBlock,
  GroupLanguage,
  ItemBlock,
  LatestBlock,
  LatestCard,
  LinkBlock,
  MegaCell,
  MegaStrip,
  MobileGlanceBlock,
  MobileLatestBlock,
  MobileStripBlock,
  NavGroup,
  NavItem,
  NavLinkItem,
  NavStat,
  PeopleBlock,
  PortfolioCard,
  PortfolioCardsBlock,
} from "@/config/nav";

/** A menu page link. external: goes to the ESR Group site (Explore drawn with open_in_new; named so for screen readers). */
export type LocalNavItem = NavItem & { external?: boolean };

export type LocalItemBlock = Omit<ItemBlock, "item"> & { item: LocalNavItem };
/** "Find available property": a search field into the ESR Japan property search, popular regions (desktop), then "View all properties in Japan". */
export type PropertySearchBlock = { type: "propertySearch"; heading: string; placeholder: string; popular?: { label: string; links: NavLinkItem[] }; link: NavLinkItem };
/** "Explore key funds": heading with "Explore All funds" beside it, over fund cards (the Latest card design). */
export type FundsBlock = { type: "funds"; heading: string; cards: LatestCard[]; link: NavLinkItem };

export type LocalMegaBlock = LocalItemBlock | PropertySearchBlock | FundsBlock | CaseStudiesBlock | LatestBlock | PeopleBlock | PortfolioCardsBlock | GlanceBlock | LinkBlock;
/** A desktop mega menu cell, as in config/nav.ts (1440 geometry), holding local blocks. */
export type LocalMegaCell = Omit<MegaCell, "blocks"> & { blocks: LocalMegaBlock[] };
export type LocalMegaPanel = {
  /** Column widths at 1440, used as fr; [fr, min px] keeps a column from narrowing below min px toward 1180 */
  cols: (number | [number, number])[];
  rows: number[];
  cells: LocalMegaCell[];
  strip?: MegaStrip;
};

export type LocalMobileBlock = PropertySearchBlock | FundsBlock | CaseStudiesBlock | MobileLatestBlock | PeopleBlock | MobileStripBlock | PortfolioCardsBlock | MobileGlanceBlock;

export type LocalSection = {
  id: string;
  /** Header label */
  label: string;
  /** Width of the label's text box in the 1440 frame: Medium (closed) and Bold (its menu open) */
  labelWidth: [number, number];
  /** Mobile rows in reading order (Figma Local_*_mob) */
  groups: (Omit<NavGroup, "items"> & { items: LocalNavItem[] })[];
  panel: LocalMegaPanel;
  /** Mobile: blocks above the rows (Our portfolio's property search) */
  mobileTop?: LocalMobileBlock[];
  /** Mobile: blocks after the rows */
  mobile: LocalMobileBlock[];
  /** Mobile: the blocks replace the page rows (Our portfolio's cards hold the same links) */
  mobileReplacesRows?: boolean;
};

/* ------------------------------------------------------------------- site */

export const LOCAL_SITE = {
  /** The market name in the utility bar and on the market button */
  market: "Japan",
  /** "Currently viewing:" in the market panel */
  current: "Japan (EN)",
  home: "/jp",
  homeLabel: "ESR Japan home",
  /** The local Contact us page (header button, mobile menu, About strip) */
  contact: "/jp/contact",
};

/** Utility bar, right (desktop): Find properties is the ESR Japan property search. */
export const LOCAL_UTILITY: NavLinkItem[] = [
  { label: "Find properties", href: "/properties" },
  { label: "Tenant portal login", href: null },
  { label: "Find jobs", href: null },
];

/**
 * The way back to the ESR Group site from the market panel. Not drawn (the local panel lists the 11 markets
 * only); added as a twelfth row in the same design so the group site can be reached from a local site, with
 * the group's four languages (English goes to the group home, the others are not part of the prototype).
 */
export const GROUP_SITE_ROW: { name: string; languages: GroupLanguage[]; href: string } = { name: "ESR Group", languages: GROUP_LANGUAGES, href: "/" };

/** A link to an ESR Group page, named for screen readers. */
export const GROUP_SITE_SUFFIX = "(ESR Group site)";

/** Which section a local path belongs to, for the active header item and the mobile menu's opening view. */
export function localActiveSection(pathname: string): string | null {
  const p = pathname.replace(/\/$/, "");
  if (["/jp/portfolio", "/jp/properties", "/jp/developments", "/jp/property-tours"].some((r) => p === r || p.startsWith(`${r}/`))) return "portfolio";
  if (p === "/jp/news" || p.startsWith("/jp/news/")) return "news";
  if (p === "/jp/investors" || p.startsWith("/jp/investors/")) return "investors";
  if (p === "/jp/sustainability" || p.startsWith("/jp/sustainability/")) return "sustainability";
  if (["/jp/about", "/jp/leadership", "/jp/proven-capability", "/jp/our-people", "/jp/our-customers"].some((r) => p === r || p.startsWith(`${r}/`))) return "about";
  return null;
}

/* -------------------------------------------------------------- portfolio */

const PORTFOLIO_PAGE = "/jp/portfolio";
/** Data centres and Adjacent infrastructure are group businesses: the local menu links to the group pages */
const DATA_CENTRES_GROUP = "/portfolio/data-centres";
/** Adjacent infrastructure (drawn as its own website): the group Adjacent infrastructure page, as in the group menu */
const INFRASTRUCTURE_SITE = "/portfolio/adjacent-infrastructure";
/** The ESR Japan property search */
const PROPERTY_SEARCH_HREF = "/properties";
const regionSearch = (region: string) => `/properties/search?q=${encodeURIComponent(region)}`;

const PROPERTY_SEARCH: PropertySearchBlock = {
  type: "propertySearch",
  heading: "Find available property",
  placeholder: "Search by prefecture, city or estate",
  // Popular regions open the property search already filtered
  popular: { label: "Popular:", links: ["Kanto", "Kansai", "Chubu", "Kyushu"].map((r) => ({ label: r, href: regionSearch(r) })) },
  link: { label: "View all properties in Japan", href: PROPERTY_SEARCH_HREF },
};
/** The ESR Group job alerts sign-up (one page for every market) */
const VACANCIES: NavLinkItem = { label: "Stay up to date on vacancies", href: JOB_ALERTS_HREF };

/** Local Japan / desktop 2276:820 and mobile 1998:71718 */
const P = {
  overview: { icon: "globe_asia", title: "Our portfolio in Japan", text: "Everything we own and manage in Japan", href: PORTFOLIO_PAGE },
  properties: { icon: "apartment", title: "Properties", text: "Standing assets across Japan", meta: "XXX standing assets in Japan", href: "/jp/properties" },
  developments: { icon: "handyman", title: "Developments", text: "Pipeline, technology and sustainability.", meta: "XX projects in delivery in Japan", href: "/jp/developments" },
  dataCentres: { icon: "database", title: "Data centres", text: "Digital infrastructure capability", meta: "XXX MW  ·  X markets", href: DATA_CENTRES_GROUP },
  infrastructure: { icon: "cell_tower", title: "Adjacent infrastructure", text: "Our adjacent infrastructure business, on its own website", href: INFRASTRUCTURE_SITE, cta: "Visit site", offsite: true },
} satisfies Record<string, PortfolioCard>;

const portfolioCards = (mobile: boolean): PortfolioCardsBlock => ({
  type: "portfolioCards",
  lead: P.overview,
  group: {
    icon: "apartment",
    title: INDUSTRIAL_GROUP,
    text: "Properties and developments in Japan",
    meta: "XXX properties  ·  XX million sqm  ·  X regions",
    children: [P.properties, mobile ? { ...P.developments, text: "Pipeline, technology and sustainability" } : P.developments],
  },
  cards: [P.dataCentres, P.infrastructure],
});

const GLANCE_HEADING = "ESR Japan at a glance";
const GLANCE_STATS: NavStat[] = [
  { value: "¥X.Xtn", label: "AUM in Japan", size: 21 },
  { value: "XXX", label: "Logistics assets" },
  { value: "X.XMil m²", label: "gross floor area" },
];

const PORTFOLIO: LocalSection = {
  id: "portfolio",
  label: "Our portfolio",
  labelWidth: [85, 88],
  // Page rows for reference (the menus show them as the cards)
  groups: [{ items: [P.overview] }, { eyebrow: INDUSTRIAL_GROUP, nested: true, items: [P.properties, P.developments] }, { items: [P.dataCentres, P.infrastructure] }],
  panel: {
    cols: [1],
    // The group menu's cards row, then the property search beside the map zoomed to Japan, then the vacancies link
    rows: [410, 262, 72],
    cells: [
      { col: 1, row: 1, pad: [32, 30, 32, 30], line: "b", blocks: [portfolioCards(false)] },
      {
        col: 1,
        row: 2,
        pad: [21, 34, 0, 30],
        flow: "row",
        gap: 40,
        blocks: [PROPERTY_SEARCH, { type: "glance", variant: "map", heading: GLANCE_HEADING, stats: GLANCE_STATS, focus: "Japan" }],
      },
      { col: 1, row: 3, pad: [20, 30, 28, 30], blocks: [{ type: "link", link: VACANCIES }] },
    ],
  },
  mobileTop: [{ ...PROPERTY_SEARCH, popular: undefined }],
  mobileReplacesRows: true,
  mobile: [
    portfolioCards(true),
    { type: "glanceStats", heading: GLANCE_HEADING, stats: [GLANCE_STATS[0], GLANCE_STATS[1], { value: "X.XMil m²", label: "Gross floor area" }], link: VACANCIES },
  ],
};

/* -------------------------------------------------------------- investors */

/** Local_Investors 1996:34487: the local Investment management page (/jp/investors) */
const INVESTORS_PAGE = "/jp/investors";
const I = {
  investing: { icon: "attach_money", title: "Investors overview", text: "Strategy and approach", href: INVESTORS_PAGE },
  track: { icon: "area_chart", title: "Track record", text: "Performance and proof points", href: `${INVESTORS_PAGE}#track-record` },
  governance: { icon: "analytics", title: "Governance and reporting", text: "Disclosures and policies", href: null },
} satisfies Record<string, LocalNavItem>;

/** The two drawn ESR Japan funds, to the Japan fund pages (core, development) */
const FUNDS: FundsBlock = {
  type: "funds",
  heading: "Explore key funds",
  cards: [
    { title: "ESR Milestone Partnership (EMP)", text: "Core Plus Industrial", href: "/jp/investors/funds/core-funds" },
    { title: "ESR Japan Development Partnership II (EADP II)", text: "Develop to Core", href: "/jp/investors/funds/development-funds" },
  ],
  link: { label: "Explore All funds", href: INVESTORS_PAGE },
};

const INVESTORS: LocalSection = {
  id: "investors",
  label: "Investment management",
  labelWidth: [160, 164],
  groups: [{ items: [I.investing, I.track, I.governance] }],
  panel: {
    // Column lines at 260, 550 and 832; items at 30, 302 and 592 (tops as drawn); funds from 885 to 1394
    cols: [260, 290, 282, 608],
    rows: [398],
    cells: [
      { col: 1, pad: [43, 16, 0, 30], blocks: [{ type: "item", item: I.investing }] },
      { col: 2, pad: [42, 16, 0, 42], line: "l", blocks: [{ type: "item", item: I.track }] },
      { col: 3, pad: [37, 16, 0, 42], line: "l", blocks: [{ type: "item", item: I.governance }] },
      { col: 4, pad: [36, 46, 43, 53], line: "l", blocks: [FUNDS] },
    ],
  },
  mobile: [FUNDS],
};

/* --------------------------------------------------------- sustainability */

const S = {
  approach: { icon: "nest_eco_leaf", title: "Sustainability overview", text: "Strategy, targets and progress", href: "/jp/sustainability" },
  // video_template is drawn as an outline only; view_day is that outline (as in the group menu)
  cases: { icon: "view_day", title: "Sustainability case studies", text: "How it works in practice", href: null },
  governance: { icon: "policy", title: "Governance and management", text: "Reports, data packs and policies", href: null },
} satisfies Record<string, LocalNavItem>;

/** Featured case studies (Local_ESG 1996:34728); no local case study pages, so inert. */
const CASE_STUDIES = caseStudiesBlock(["Japan", "Australia"], null);

const SUSTAINABILITY: LocalSection = {
  id: "sustainability",
  label: "Sustainability",
  labelWidth: [91, 94],
  groups: [{ items: [S.approach, S.cases, S.governance] }],
  panel: {
    // The group Sustainability menu (Local_ESG 672:26471 draws the same panel)
    // Governance and management takes its cell and the column holds at 260, as in the group menu
    cols: [[295, 225], [295, 240], [295, 260], [555, 440]],
    rows: [291],
    cells: [
      { col: 1, pad: [58, 16, 0, 30], blocks: [{ type: "item", item: S.approach, reserve: true }] },
      { col: 2, pad: [57, 16, 0, 38], line: "l", blocks: [{ type: "item", item: S.cases, reserve: true }] },
      { col: 3, pad: [57, 16, 0, 38], line: "l", blocks: [{ type: "item", item: S.governance, reserve: true, wide: true }] },
      { col: 4, pad: [57, 24, 32, 31], surface: true, blocks: [CASE_STUDIES] },
    ],
  },
  mobile: [CASE_STUDIES],
};

/* ------------------------------------------------------------------- news */

const NEWS_PAGE = "/jp/news";
const N = {
  all: { icon: "book_5", title: "All stories", text: "Everything in one feed", href: NEWS_PAGE },
  thought: { icon: "news", title: "Thought leadership", text: "Group and market updates", href: `${NEWS_PAGE}?type=thought-leadership` },
  press: { icon: "brand_awareness", title: "Press releases", text: "Official announcements", href: `${NEWS_PAGE}?type=press-release` },
  cases: { icon: "area_chart", title: "Case studies", text: "Capability in practice", href: `${NEWS_PAGE}?type=case-study` },
} satisfies Record<string, LocalNavItem>;

const LOREM = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor";
const LATEST: LatestBlock = {
  type: "latest",
  heading: "Latest",
  cards: [
    { title: "Press release · Japan", text: LOREM, href: "/jp/news/jp-news-01" },
    { title: "Case study · Japan", text: LOREM, href: "/jp/news/jp-news-03" },
    { title: "News · Japan", text: LOREM, href: "/jp/news/latest-1" },
  ],
};
/** "Media kit" removed (presentation feedback) */
const MEDIA_LINKS: NavLinkItem[] = [{ label: "Media enquiries", href: null }];

const NEWS: LocalSection = {
  id: "news",
  label: "News and insights",
  labelWidth: [123, 126],
  // Press releases to the right of All stories (Local_News 1996:34596)
  groups: [{ items: [N.all, N.press, N.thought, N.cases] }],
  panel: {
    cols: [295, 295, 850],
    rows: [199, 218],
    cells: [
      { col: 1, row: 1, pad: [38, 16, 0, 30], line: "b", blocks: [{ type: "item", item: N.all }] },
      { col: 2, row: 1, pad: [37, 16, 0, 38], line: "lb", blocks: [{ type: "item", item: N.press }] },
      { col: 1, row: 2, pad: [52, 16, 0, 30], blocks: [{ type: "item", item: N.thought }] },
      { col: 2, row: 2, pad: [51, 16, 0, 38], line: "l", blocks: [{ type: "item", item: N.cases }] },
      // Cards from 630 at 236 each (gap 20); the "Latest" heading sits 2px further in, as in the group menu
      { col: 3, row: 1, rowSpan: 2, pad: [37, 62, 24, 40], line: "l", blocks: [LATEST] },
    ],
    strip: { line: true, align: "start", pad: [30, 30], gap: 70, links: MEDIA_LINKS },
  },
  mobile: [{ ...LATEST, links: MEDIA_LINKS }],
};

/* ------------------------------------------------------------------ about */

const A = {
  about: { title: "About us", text: "Who we are and how we got here", href: "/jp/about" },
  leadership: { title: "Our leadership", text: "The people running the team", href: "/jp/leadership" },
  capability: { title: "Proven capability", text: "Case studies across the group", href: "/jp/proven-capability" },
  customers: { title: "Our customers", text: "The industries we serve", href: "/jp/our-customers" },
  governance: { title: "Corporate governance", text: "Reports, policies and disclosures", href: null },
} satisfies Record<string, LocalNavItem>;
/** Mobile (719:1454) keeps the group wording for Our leadership */
const LEADERSHIP_MOBILE: LocalNavItem = { ...A.leadership, text: "The people running the group" };

const PEOPLE_TEXT = "The culture and values behind the group, and where we're hiring.";
const PEOPLE_COUNT = { value: "XX+", label: "people across Japan" };
const PEOPLE: PeopleBlock = {
  type: "people",
  heading: { label: "Our people", href: "/jp/our-people" },
  text: PEOPLE_TEXT,
  stats: [PEOPLE_COUNT, { value: "XX", label: "Offices" }],
  // "Open roles" (client feedback round; was the inert "Find jobs at ESR")
  link: { label: "Open roles", href: "/jp/our-people/open-roles" },
};
const PEOPLE_MOBILE: PeopleBlock = { ...PEOPLE, stats: [PEOPLE_COUNT, { value: "XX", label: "markets" }] };

const ABOUT: LocalSection = {
  id: "about",
  label: "About",
  labelWidth: [41, 43],
  groups: [
    { eyebrow: "The company", items: [A.about, LEADERSHIP_MOBILE] },
    { eyebrow: "Our capability", items: [A.capability, A.customers] },
    { eyebrow: "Governance", items: [A.governance] },
  ],
  panel: {
    // Column lines at 295, 590 and 902; eyebrows 35 down, Our people at 945
    cols: [295, 295, 312, 538],
    rows: [417],
    cells: [
      {
        col: 1,
        pad: [35, 16, 24, 30],
        eyebrow: "The company",
        gap: 75,
        blocks: [
          { type: "item", item: A.about, reserve: true },
          { type: "item", item: A.leadership, reserve: true },
        ],
      },
      {
        col: 2,
        pad: [35, 16, 24, 43],
        line: "l",
        eyebrow: "Our capability",
        gap: 75,
        blocks: [
          { type: "item", item: A.capability, reserve: true },
          { type: "item", item: A.customers, reserve: true },
        ],
      },
      { col: 3, pad: [35, 16, 24, 55], line: "l", eyebrow: "Governance", blocks: [{ type: "item", item: A.governance, reserve: true }] },
      { col: 4, pad: [35, 32, 24, 43], line: "l", blocks: [PEOPLE] },
    ],
    strip: { line: false, align: "end", pad: [30, 32], links: [{ label: "Contact us", href: LOCAL_SITE.contact }] },
  },
  // The mobile frame's strip keeps the group link (Corporate governance), as drawn
  mobile: [PEOPLE_MOBILE, { type: "strip", links: [{ label: "Corporate governance", href: null }] }],
};

export const LOCAL_SECTIONS: LocalSection[] = [PORTFOLIO, INVESTORS, SUSTAINABILITY, NEWS, ABOUT];

/* ----------------------------------------------------------------- footer */

export type LocalFooterGroup = { title: string; links: (NavLinkItem & { external?: boolean })[] };

/**
 * Local footer ("Local footer / Full listing", Components 192:9837; mobile Local-Footer / mob 311:6622).
 * The same listing as the group footer, linked to the local pages where they exist.
 */
export const LOCAL_FOOTER: Record<"portfolio" | "investors" | "sustainability" | "news" | "about", LocalFooterGroup> = {
  // Local footer on R2_Local_homepage_>10Properties 1347:52640: Data centres and Adjacent infrastructure leave the local site (↗)
  portfolio: {
    title: "Our portfolio",
    links: [
      { label: "Find properties", href: PROPERTY_SEARCH_HREF },
      { label: "Properties", href: "/jp/properties" },
      { label: "Developments", href: "/jp/developments" },
      { label: "Data centres", href: DATA_CENTRES_GROUP, external: true },
      { label: "Adjacent infrastructure", href: INFRASTRUCTURE_SITE, external: true },
      { label: "Portfolio overview", href: PORTFOLIO_PAGE },
    ],
  },
  investors: {
    title: "Investment management",
    links: [
      { label: "Investors overview", href: INVESTORS_PAGE },
      { label: "Funds", href: INVESTORS_PAGE },
    ],
  },
  sustainability: {
    title: "Sustainability",
    links: [
      { label: "Sustainability overview", href: "/jp/sustainability" },
      { label: "Sustainability case studies", href: null },
      { label: "Governance and management", href: null },
    ],
  },
  news: {
    title: "News and insights",
    links: [
      { label: "All stories", href: NEWS_PAGE },
      { label: "Thought leadership", href: N.thought.href },
      { label: "Press releases", href: N.press.href },
      { label: "Case studies", href: N.cases.href },
    ],
  },
  about: {
    title: "About",
    links: [
      { label: "About us", href: "/jp/about" },
      { label: "Our leadership", href: "/jp/leadership" },
      { label: "Our customers", href: "/jp/our-customers" },
      { label: "Proven capability", href: "/jp/proven-capability" },
      // "Ressources" in Figma; spelt as in the group footer
      { label: "Resources", href: null },
      { label: "Corporate governance", href: null },
      { label: "Our people", href: "/jp/our-people" },
      { label: "Open roles", href: "/jp/our-people/open-roles" },
    ],
  },
};

export const LOCAL_FOOTER_COPY = {
  connect: "Connect with us",
  copyright: "© 2026 ESR. All Rights Reserved.",
  legal: ["Terms & Conditions", "Privacy", "Cookies Policy"],
};
