/**
 * /portfolio/estates/westlink: "Estate leasing — Westlink Industry Park (AU)" (Figma 2276:817; mobile 2011:21535;
 * mobile sticky bar 2011:22045), verbatim from the desktop frame. The editorial estate page: a high-level view of
 * a flagship estate, separate from the property (leasing) detail pages, and kept once the estate is fully leased.
 * Images, the map, the documents and the building pages are placeholders.
 */
import { JP_DRAWN_PROPERTY, jpPropertyHref } from "@/data/site/local/property-detail";

export const ESTATE_PATH = "/portfolio/estates/westlink";
export const ESTATE_DOCS_PATH = `${ESTATE_PATH}/documentation`;
/** In-page anchors */
export const ESTATE_SPACE_ID = "available-space";
export const ESTATE_ENQUIRY_ID = "estate-enquiry";

/** The drawn property detail page stands in for every building page (one property template in the prototype) */
const BUILDING_PAGE = jpPropertyHref(JP_DRAWN_PROPERTY.name);

export const ESTATE = {
  name: "Westlink Industry Park",
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Our portfolio", href: "/portfolio" },
    { label: "Properties", href: "/portfolio/properties" },
    { label: "Westlink Industry Park", href: null },
  ],
  /** "Hero — full-bleed image or video" (2009:21391) */
  hero: {
    eyebrow: "WESTLINK INDUSTRY PARK  ·  CRANBOURNE WEST, VIC",
    title: "Your gateway to growth",
    body: "A 100-hectare logistics estate in Melbourne’s south east, built for the businesses that keep Victoria moving.",
    primary: "View available space",
    secondary: "Make an enquiry",
    pause: "Pause video",
    play: "Play video",
  },
  /** "Intro — 50/50" (2009:21413) */
  intro: {
    lines: ["Prime position.", "Future-ready design.", "Green innovation."],
    body: "Westlink Industry Park puts your operation on the doorstep of Melbourne’s south-east growth corridor, with direct access to major freeways, the Port of Melbourne and a growing local workforce. Every building is designed for flexibility today and the demands of tomorrow.",
    link: "Find out more about space at Westlink",
  },
  /** "Explore the estate — image gallery (only carousel)" (2015:21803) */
  gallery: {
    eyebrow: "THE ESTATE",
    title: "Explore the estate",
    sub: "The masterplan, the estate from above and what’s coming next.",
    slides: [
      "Estate masterplan render",
      "Aerial view across the estate",
      "Building 4 under construction",
      "Wetlands and walking trails",
      "Artist’s impression, stage 2",
    ],
  },
  /** "Location — dark band" (2009:21446) */
  location: {
    eyebrow: "LOCATION",
    title: "Victoria’s most coveted logistics precinct",
    address: "590–620 Western Port Highway, Cranbourne West VIC",
    rows: [
      { label: "Western Port Highway", value: "X min" },
      { label: "Monash Freeway (M1)", value: "X min" },
      { label: "Port of Melbourne", value: "XX min" },
      { label: "Melbourne CBD", value: "XX min" },
      { label: "Melbourne Airport", value: "XX min" },
    ],
    /** The estate's location on the live site's map: not part of the prototype (inert) */
    link: { label: "Explore Westlink", href: null as string | null },
    pin: "Westlink Industry Park",
  },
  /** "Available space — grid" (2010:21364): three cards, "View all 5 buildings" shows the other two */
  space: {
    eyebrow: "AVAILABLE SPACE",
    title: "Find your space at Westlink",
    sub: "X buildings available now or pre-lease. Each links through to its property page.",
    buildings: [
      { status: "Available now", title: "Westlink · Building 2" },
      { status: "Available now", title: "Westlink · Building 4" },
      { status: "Pre-lease", title: "Westlink · Building 6" },
      { status: "Coming soon", title: "Westlink · Building 7" },
      { status: "Coming soon", title: "Westlink · Building 8" },
    ].map((b) => ({ ...b, location: "Cranbourne West, VIC", type: "Industrial", size: "XX,XXX sqm warehouse", href: BUILDING_PAGE })),
    shown: 3,
    viewAll: "View all 5 buildings at Westlink",
    showFewer: "Show fewer buildings",
    cta: "Explore",
  },
  /** "Estate amenities — mosaic" (2010:21516) */
  amenities: {
    eyebrow: "ESTATE AMENITIES",
    title: "Space to grow your way",
    sub: "Parklands, wetlands and places to recharge, built into the estate.",
    images: ["Walking trails wind through native parklands", "Café overlooking the wetlands", "Sunlight-filled spaces that support wellbeing"],
  },
  /** "Sustainability — icon columns + feature" (2010:21569) */
  sustainability: {
    eyebrow: "SUSTAINABILITY",
    title: "Designed to tread lightly",
    sub: "Built to a X Star Green Star target, with features that cut running costs as well as emissions.",
    items: [
      { icon: "solar_power", title: "Solar PV arrays" },
      { icon: "water_drop", title: "Rainwater harvesting" },
      { icon: "ev_station", title: "EV charging" },
      { icon: "park", title: "Native vegetation" },
      { icon: "wb_sunny", title: "Natural daylight" },
    ].map((i) => ({ ...i, body: "[One line on what this means for customers]" })),
    quote: "“XX% of the estate’s energy comes from on-site solar.”",
    link: { label: "Read about our sustainability approach", href: "/sustainability" },
  },
  /** "Feature — image + text" (2010:21609) */
  feature: {
    eyebrow: "WORKPLACE",
    title: "Where business flows naturally",
    body: "Wide internal roads, separated car and truck access and generous hardstand keep operations moving, while offices open onto green space.",
    cta: "View available space",
  },
  /** "Full-bleed image slider — the future of logistics" (2016:21896): four slides, one drawn */
  slider: {
    eyebrow: "THE FUTURE OF LOGISTICS",
    title: "Built for what’s next",
    body: "Automation-ready floors, high-capacity power and room to expand, so the estate grows with your operation.",
    count: 4,
  },
  /** "Connected community — quote + logo strip" (2010:21668) */
  community: {
    eyebrow: "CONNECTED COMMUNITY",
    quote: "Westlink gave us room to grow and a location our drivers and our customers love. [Customer quote placeholder]",
    name: "Firstname Lastname",
    role: "Role, Company · Building 2",
    customers: ["CUSTOMER 1", "CUSTOMER 2", "CUSTOMER 3", "CUSTOMER 4", "CUSTOMER 5"],
  },
  /** "Downloads + planning documentation" (2010:21692): the files are inert; Planning documentation opens its page */
  resources: {
    eyebrow: "RESOURCES",
    title: "Estate brochures and documents",
    items: [
      { icon: "picture_as_pdf", title: "Estate brochure", meta: "PDF · X MB", href: null, kind: "download" as const },
      { icon: "map", title: "Masterplan", meta: "PDF · X MB", href: null, kind: "download" as const },
      {
        icon: "gavel",
        title: "Planning documentation",
        meta: "Planning permits and approvals for this estate",
        href: ESTATE_DOCS_PATH as string | null,
        kind: "page" as const,
      },
    ],
  },
  /** "Leasing contacts" (2013:21693) */
  contacts: {
    eyebrow: "LEASING CONTACTS",
    title: "Talk to our leasing team",
    people: [1, 2].map(() => ({ name: "Firstname Lastname", role: "Leasing Manager, VIC", phone: "+61 X XXXX XXXX", email: "name@esr.com" })),
    /** ?contacts=team: no individuals, one team contact (placeholders) */
    team: {
      title: "Contact our leasing team",
      body: "Ask about space, timing or a site visit.",
      phone: "+61 X XXXX XXXX",
      email: "leasing@esr.com",
      enquire: "Enquire",
    },
  },
  /** Mobile sticky bar (2011:22045) */
  sticky: { space: "View space", enquire: "Enquire" },
};

/* ------------------------------------------------------------ documentation */

const docs = (n: number) => Array.from({ length: n }, () => ({ name: "Document title", href: null }));
const categories = (n: number) =>
  Array.from({ length: n }, (_, i) => ({ label: "Category title", documents: docs(i === 0 ? 11 : 4) }));

/**
 * /portfolio/estates/westlink/documentation: "Group_Documentation page" (Figma 2276:816; earlier variant 2187:26947;
 * mobile 2187:27156), verbatim: the planning documents a development site must publish, by section and category.
 * Two document sections as drawn (12 and 4 categories, the first of each open with 11 documents; the closed
 * categories are given 4 placeholder documents each). The files are not part of the prototype (inert).
 */
export const ESTATE_DOCS = {
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Our portfolio", href: "/portfolio" },
    { label: "Properties", href: "/portfolio/properties" },
    { label: "Westlink Industry Park", href: ESTATE_PATH },
    { label: "Planning documentation", href: null },
  ],
  title: "Westlink Industry Park planning documentation",
  body: "[Description of what to expect on this page] Lorem ipsum dolor sit amet consectetur. Id bibendum proin auctor eget. Rutrum nibh augue a quis a diam nisl egestas. ",
  sections: [12, 4].map((n, i) => ({
    id: `documents-${i + 1}`,
    title: ["Development application documents", "Environmental and technical reports"][i],
    sub: "Below are all the documents required by the State Government to approve this development site.",
    groups: categories(n),
    disclaimer: "Disclaimer text if needed",
  })),
};
