/**
 * Preference centre copy and topics (Figma Forms page, "Preference centre" 2261:402: desktop 2261:404,
 * mobile 2261:623, sticky bar 2261:823). Verbatim from the desktop frame; the drawn ticks are the default state.
 */

/** The markets going live; the rest (Malaysia, Saudi Arabia, South Korea, Thailand, Vietnam) join later */
export type MarketId = "anz" | "india" | "indonesia" | "japan" | "singapore";
export type LocalTopicId = "spaceReport" | "industrial" | "dataCentre" | "news" | "investor" | "agent";
export type GroupTopicId = "industrialReport" | "news" | "investor" | "dcReport" | "dcNews";

export type PrefTopic<T extends string> = { id: T; label: string; description: string };

export const PREF_INTRO = {
  title: "Preference centre",
  body: "Choose what you hear from ESR and where. You can change this at any time. Enquiries you’ve made with us will still get a reply, whatever you choose here.",
  signedInAs: "Managing preferences for",
  email: "name@company.com",
};

/**
 * Communication preference (Email / Mobile / Both). Not at go-live: the box keeps only the email address.
 * Kept for a later phase (India won't pursue mobile until H2 2027); /preferences?comms=full shows it.
 */
export const PREF_CHANNEL = {
  heading: "COMMUNICATION PREFERENCE",
  options: [
    { id: "email", label: "Email", description: "Updates to your inbox", icon: "mail" },
    { id: "mobile", label: "Mobile", description: "SMS for [specific items]", icon: "smartphone" },
    { id: "both", label: "Both", description: "Email and SMS", icon: "devices" },
  ],
  emailLabel: "Email address",
  mobileLabel: "Mobile number",
  mobilePlaceholder: "+61  4XX XXX XXX",
} as const;

export type ChannelId = (typeof PREF_CHANNEL.options)[number]["id"];

export const PREF_SELECT_HEADING = {
  title: "Select what you’d like to see from ESR",
  body: "ESR Group first, then each market. Expand a market to choose topics.",
};

export const PREF_LOCAL_EYEBROW = "YOUR LOCAL MARKET";
export const PREF_GROUP = { eyebrow: "THE GROUP", title: "ESR Group" };
export const OPT_INTO_ALL = "Opt into all comms";

/** "Your local market" topics (the drawn local market is Australia & New Zealand) */
export const LOCAL_TOPICS: PrefTopic<LocalTopicId>[] = [
  { id: "spaceReport", label: "Monthly space report", description: "Industrial, logistics, every month." },
  { id: "industrial", label: "Industrial property and development updates", description: "Groundbreakings, milestones and new space as it becomes available." },
  { id: "dataCentre", label: "Data centre updates", description: "Data centre news and capacity in this market." },
  { id: "news", label: "ESR news and announcements", description: "Company news, announcements and updates." },
  { id: "investor", label: "Investor news", description: "Fund updates, results and investment insights." },
  { id: "agent", label: "Agent recognition program", description: "Agent events, incentives and recognition, when available." },
];

/** Topics under an expanded market in "Other markets" (the drawn Japan row: no agent program) */
export const OTHER_MARKET_TOPICS = LOCAL_TOPICS.filter((t) => t.id !== "agent");

export const GROUP_TOPICS: PrefTopic<GroupTopicId>[] = [
  { id: "industrialReport", label: "Industrial monthly space report", description: "Industrial and logistics availability across all our markets." },
  { id: "news", label: "ESR news and announcements", description: "Results, acquisitions, announcements and case studies." },
  { id: "investor", label: "Investor news", description: "Fund updates, results and investment insights." },
  { id: "dcReport", label: "Data centre monthly space report", description: "Data centre capacity across our markets." },
  { id: "dcNews", label: "Data centre news and announcements", description: "Not available at go-live." },
];

/** The markets live at launch, alphabetical, listed under ESR Group */
export const PREF_MARKETS: { id: MarketId; name: string }[] = [
  { id: "anz", name: "Australia & New Zealand" },
  { id: "india", name: "India" },
  { id: "indonesia", name: "Indonesia" },
  { id: "japan", name: "Japan" },
  { id: "singapore", name: "Singapore" },
];

/** Topics for a market: Australia & New Zealand also runs the agent recognition program */
export const marketTopics = (m: MarketId) => (m === "anz" ? LOCAL_TOPICS : OTHER_MARKET_TOPICS);

export const PREF_OTHER_MARKETS = {
  eyebrow: "LOCAL MARKETS",
  title: "We operate across Oceania and Asia. Choose which markets you’re interested in hearing from.",
  hint: "Listed alphabetically. Expand a market to choose topics.",
  /** Mobile (2261:623) */
  hintMobile: "Tap a market to choose topics.",
  /** Mobile: the first box in an expanded market */
  allFor: (market: string) => `All comms for ${market}`,
  /** Mobile: count beside an expanded market */
  selected: (n: number) => `${n} selected`,
  allMarkets: "Opt into all markets",
};

export const PREF_UNSUBSCRIBE = {
  label: "Unsubscribe from all ESR marketing communications",
  description: "You’ll still receive replies to enquiries and essential service messages.",
};

export const PREF_ACTIONS = {
  save: "Save preferences",
  lastUpdated: "Last updated",
  /** Drawn date of the last save */
  drawnDate: "12 Nov 2026",
  /** Sticky bar on mobile (2261:823) */
  unsaved: "Unsaved changes",
  /** Not drawn: confirmation after a save */
  saved: "Your preferences are saved",
};

export const PREF_FOOTER = "© 2026 ESR. All Rights Reserved.";

export type PrefState = {
  channel: ChannelId;
  email: string;
  mobile: string;
  /** Topics ticked per market */
  markets: Record<MarketId, LocalTopicId[]>;
  group: GroupTopicId[];
  unsubscribeAll: boolean;
};

/** The drawn state: Both; AU & NZ space report + industrial updates; Group news; Japan space report, industrial and news */
export function defaultPrefs(): PrefState {
  const markets = Object.fromEntries(PREF_MARKETS.map((m) => [m.id, [] as LocalTopicId[]])) as Record<MarketId, LocalTopicId[]>;
  markets.anz = ["spaceReport", "industrial"];
  markets.japan = ["spaceReport", "industrial", "news"];
  return { channel: "both", email: PREF_INTRO.email, mobile: "", markets, group: ["news"], unsubscribeAll: false };
}
