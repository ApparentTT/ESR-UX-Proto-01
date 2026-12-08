/**
 * Open roles page (Figma: Our people section, "Open roles page" row: OpenRoles local 2339:628 is the primary
 * layout for both Group and local; Country dropdown open 2341:2). Roles come from Workable on the live site, so
 * "View role" is inert here. Placeholder roles across 13 countries, generated per department mix; Australia's four
 * are written out (client feedback round) so picking Australia shows the short flat list, while the Australia and
 * New Zealand market default (Australia 4 + New Zealand 3 = 7) keeps the department groups. Totals are counted from
 * ROLES, never typed.
 */

export const DEPARTMENTS = [
  "Property and asset management",
  "Development and construction",
  "Investment management",
  "Finance",
  "Corporate",
] as const;
export type Department = (typeof DEPARTMENTS)[number];

export type Country = { id: string; name: string; cities: string[] };

export const COUNTRIES: Country[] = [
  { id: "au", name: "Australia", cities: ["Sydney, NSW", "Melbourne, VIC", "Brisbane, QLD"] },
  { id: "cn", name: "China", cities: ["Shanghai, China", "Beijing, China", "Shenzhen, China"] },
  { id: "hk", name: "Hong Kong", cities: ["Hong Kong"] },
  { id: "in", name: "India", cities: ["Mumbai, India", "Bengaluru, India", "Delhi, India"] },
  { id: "id", name: "Indonesia", cities: ["Jakarta, Indonesia"] },
  { id: "jp", name: "Japan", cities: ["Tokyo, Japan", "Osaka, Japan", "Fukuoka, Japan"] },
  { id: "my", name: "Malaysia", cities: ["Kuala Lumpur, Malaysia"] },
  { id: "nz", name: "New Zealand", cities: ["Auckland, NZ"] },
  { id: "sg", name: "Singapore", cities: ["Singapore"] },
  { id: "kr", name: "South Korea", cities: ["Seoul, South Korea", "Incheon, South Korea"] },
  { id: "tw", name: "Taiwan", cities: ["Taipei, Taiwan"] },
  { id: "th", name: "Thailand", cities: ["Bangkok, Thailand"] },
  { id: "vn", name: "Vietnam", cities: ["Ho Chi Minh City, Vietnam"] },
];

/** A market is one country or several sold as one site (e.g. Australia and New Zealand) */
export type Market = { id: string; name: string; countries: string[] };

export const MARKETS: Record<string, Market> = {
  anz: { id: "anz", name: "Australia and New Zealand", countries: ["au", "nz"] },
  jp: { id: "jp", name: "Japan", countries: ["jp"] },
};

export type Role = { id: string; title: string; department: Department; country: string; location: string; posted: number };

const TITLES: Record<Department, string[]> = {
  "Property and asset management": ["Senior Asset Manager", "Property Manager", "Facilities Coordinator", "Leasing Executive", "Asset Management Analyst"],
  "Development and construction": ["Development Manager", "Project Director, Construction", "Design Manager", "Construction Manager", "Development Analyst"],
  "Investment management": ["Investment Analyst", "Fund Manager", "Investment Associate", "Capital Partnerships Manager"],
  Finance: ["Financial Controller", "Senior Accountant", "Tax Manager", "Financial Analyst"],
  Corporate: ["HR Business Partner", "People and Culture Advisor", "Legal Counsel", "Marketing Manager"],
};

/** Countries whose roles are written out rather than generated (department, title and city as listed) */
const FIXED: Record<string, Omit<Role, "id" | "country">[]> = {
  au: [
    { title: "Senior Asset Manager", department: "Property and asset management", location: "Sydney, NSW", posted: 2 },
    { title: "Development Manager", department: "Development and construction", location: "Melbourne, VIC", posted: 3 },
    { title: "Financial Controller", department: "Finance", location: "Sydney, NSW", posted: 5 },
    { title: "HR Business Partner", department: "Corporate", location: "Brisbane, QLD", posted: 1 },
  ],
};

/** Roles per department, per country (order of DEPARTMENTS); countries in FIXED are left out */
const MIX: Record<string, number[]> = {
  nz: [1, 1, 0, 0, 1],
  cn: [4, 3, 2, 1, 1],
  hk: [2, 1, 2, 1, 1],
  in: [3, 3, 1, 1, 0],
  id: [1, 1, 0, 0, 0],
  jp: [6, 5, 3, 2, 2],
  my: [1, 1, 0, 1, 0],
  sg: [2, 2, 2, 0, 1],
  kr: [4, 4, 2, 1, 1],
  tw: [1, 1, 0, 0, 0],
  th: [1, 0, 0, 0, 0],
  vn: [0, 0, 0, 0, 0],
};

export const ROLES: Role[] = COUNTRIES.flatMap((c, ci) =>
  FIXED[c.id]
    ? FIXED[c.id].map((r, i) => ({ ...r, id: `${c.id}-${i}`, country: c.id }))
    : DEPARTMENTS.flatMap((department, d) =>
        Array.from({ length: MIX[c.id][d] }, (_, i) => ({
          id: `${c.id}-${d}-${i}`,
          title: TITLES[department][(i + ci) % TITLES[department].length],
          department,
          country: c.id,
          location: c.cities[i % c.cities.length],
          posted: [2, 3, 5, 1, 7, 4, 6][(i + d) % 7],
        })),
      ),
);

export const OPEN_ROLES_COPY = {
  title: "Open roles",
  sub: (market: string) => `Find your next role with ESR ${market}.`,
  countryLabel: "Country",
  departmentLabel: "Department",
  allCountries: "All countries",
  allDepartments: "All departments",
  searchCountries: "Search countries",
  showing: (where: string) => `Showing roles in ${where}.`,
  searchAll: "Search all countries",
  backTo: (market: string) => `Back to roles in ${market}`,
  count: (n: number, where: string) => `${n} open role${n === 1 ? "" : "s"} ${where === "all" ? `across ${COUNTRIES.length} countries` : `in ${where}`}`,
  viewRole: "View role",
  viewAll: (n: number) => `View all ${n} roles`,
  showFewer: "Show fewer",
  empty: {
    title: (where: string) => `There are no open roles in ${where} right now`,
    body: "New roles are added regularly. Search all countries, or send our people team a careers enquiry.",
    enquiry: "Careers enquiry",
  },
  band: {
    title: "Looking for roles in other countries?",
    body: `ESR has open roles across ${COUNTRIES.length} countries.`,
    cta: "View roles in all countries",
  },
};
