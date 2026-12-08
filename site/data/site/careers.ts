/**
 * PEOPLE §4 "Talent development" and §6 "Mobility and growth at ESR" (inventory B45), verbatim.
 * "See all open roles" is on the Open roles module that follows Talent development (one per page; the Talent
 * development button was dropped in the client feedback round); the market tiles (external market sites) are inert.
 */
import type { TalentDevelopmentProps } from "@/components/sections/infocards/TalentDevelopment";
import type { MobilityMarketsProps } from "@/components/sections/infocards/MobilityMarkets";
import type { MediaCardData } from "@/components/sections/cards/MediaCard";
import type { OpenRole } from "@/components/sections/infocards/OpenRoles";

const PILLAR_DESCRIPTION = "[Description to be supplied by the ESR people team]";

export const PEOPLE_TALENT: TalentDevelopmentProps = {
  title: "Talent development",
  sub: "How careers are built here, from the first year through to leading a market.",
  pillars: [
    { title: "Structured development", description: PILLAR_DESCRIPTION },
    { title: "Learning and study support", description: PILLAR_DESCRIPTION },
    { title: "Secondments across markets", description: PILLAR_DESCRIPTION },
  ],
};

export const PEOPLE_MOBILITY: MobilityMarketsProps = {
  title: "Mobility and growth at ESR",
  sub: "[One to two sentences on how employees move across business units and functions, to be supplied by the ESR people team]",
  label: "Explore careers in our markets",
  markets: [
    { name: "Japan", href: null },
    { name: "Australia and New Zealand", href: null },
    { name: "South Korea", href: null },
    { name: "Greater China", href: null },
    { name: "India", href: null },
  ],
};

/* ---------- Our people: purpose, values, benefits, open roles (OurPeople Group 1273:80363, local 1273:80361) ---------- */


/** "Our purpose" (OurPurpose 1185:17681): image left, text right, no button */
export const PEOPLE_PURPOSE = {
  title: "Our purpose",
  body: "[Purpose statement to be supplied by ESR. One to two sentences on why ESR exists and what it is building towards across the group.]",
};

const VALUE_DESCRIPTION = "[Value description to be supplied by ESR]";

/** "Our values" (OurValues 1931:22093) */
export const PEOPLE_VALUES = {
  title: "Our values",
  sub: "The values that guide how we work with our customers, our partners and each other.",
  items: ["Value 01", "Value 02", "Value 03", "Value 04"].map((title) => ({ title, description: VALUE_DESCRIPTION })),
};

const BENEFIT_DESCRIPTION = "[Description to be supplied by the ESR people team]";

/** Benefits (Benefits 1931:22110): six static image cards; the hidden "India" cards are not built */
export const PEOPLE_BENEFIT_CARDS: MediaCardData[] = [
  { title: "Learning and development", body: "Structured development plans, study support and secondments across our markets." },
  { title: "Wellbeing and flexibility", body: "Flexible working, parental leave above statutory, and wellbeing support in every market." },
  { title: "Recognition and reward", body: "Clear pay frameworks, long term incentives and recognition that reaches beyond the top of the org chart." },
  { title: "Benefit 04", body: BENEFIT_DESCRIPTION },
  { title: "Benefit 05", body: BENEFIT_DESCRIPTION },
  { title: "Benefit 06", body: BENEFIT_DESCRIPTION },
];

export const PEOPLE_BENEFITS_TITLE = "Group benefits";

type OpenRolesCopy = { title: string; sub: string; viewLabel: string; roles: OpenRole[]; cta: { label: string; href: string | null } };

/** "Open roles in [Market]" (OpenRoles — local 1924:22033): three featured roles; the jobs board is external, so inert */
export const PEOPLE_OPEN_ROLES: OpenRolesCopy = {
  title: "Open roles in [Market]",
  sub: "XX roles open in [Market]. Apply through our jobs board.",
  viewLabel: "View role",
  roles: Array.from({ length: 3 }, () => ({ title: "[Role title]", location: "[Location]", contract: "[Contract type]", href: null })),
  cta: { label: "See all open roles", href: "/jp/our-people/open-roles" },
};

/** Group Our people: the same module below Talent development (client feedback round), to the group Open roles page */
export const GROUP_PEOPLE_OPEN_ROLES: OpenRolesCopy = {
  ...PEOPLE_OPEN_ROLES,
  title: "Open roles",
  sub: "XX roles open across the group.",
  cta: { label: "See all open roles", href: "/about/our-people/open-roles" },
};
