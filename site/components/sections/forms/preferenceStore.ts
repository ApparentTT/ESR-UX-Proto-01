/**
 * Prototype-only memory for the Preference centre, in this browser's localStorage (nothing is sent).
 * A sign-up, or an enquiry with its opt-in ticked, records the topics its journey adds ("Preference centre
 * after" in each Forms journey); /preferences shows them ticked on top of the last saved (or drawn) state.
 * Saving merges them in. Every storage access is guarded, so the page still works without storage.
 */
import { defaultPrefs, type GroupTopicId, type LocalTopicId, type MarketId, type PrefState } from "@/data/site/preferences";

/**
 * A topic a form adds. scope "group": ESR Group; "local": the site's market (Japan on /jp pages, else the drawn
 * local market, Australia & New Zealand); "site": the site's market on local pages, ESR Group on group pages.
 */
export type PrefSignup = { scope: "group" | "local" | "site"; topic: LocalTopicId | GroupTopicId };

type Recorded = { market: MarketId | "group"; topic: string };

const SIGNUPS_KEY = "esr-proto:pref-signups";
const PREFS_KEY = "esr-proto:prefs";

/** Group equivalents when a "site" topic is added from a group page */
const TO_GROUP: Partial<Record<string, GroupTopicId>> = { spaceReport: "industrialReport", news: "news", investor: "investor" };

function read<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function write(key: string, value: unknown) {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable: the prototype just forgets */
  }
}

/** The market a local page belongs to, from its path */
export function siteMarket(pathname: string | null): MarketId | null {
  return pathname?.startsWith("/jp") ? "japan" : null;
}

export function recordSignups(prefs: PrefSignup[] | undefined, pathname: string | null) {
  if (!prefs?.length) return;
  const local = siteMarket(pathname);
  const add: Recorded[] = [];
  for (const p of prefs) {
    if (p.scope === "group") add.push({ market: "group", topic: p.topic });
    else if (p.scope === "local") add.push({ market: local ?? "anz", topic: p.topic });
    else if (local) add.push({ market: local, topic: p.topic });
    else if (TO_GROUP[p.topic]) add.push({ market: "group", topic: TO_GROUP[p.topic]! });
  }
  write(SIGNUPS_KEY, [...(read<Recorded[]>(SIGNUPS_KEY) ?? []), ...add]);
}

/** The last saved state (or the drawn default) with any later sign-ups ticked */
export function loadPrefs(): { state: PrefState; savedOn: string | null } {
  const saved = read<{ state: PrefState; savedOn: string }>(PREFS_KEY);
  const base = defaultPrefs();
  const state: PrefState = saved?.state
    ? { ...base, ...saved.state, markets: { ...base.markets, ...saved.state.markets } }
    : base;
  for (const r of read<Recorded[]>(SIGNUPS_KEY) ?? []) {
    if (r.market === "group") {
      if (!state.group.includes(r.topic as GroupTopicId)) state.group = [...state.group, r.topic as GroupTopicId];
    } else if (state.markets[r.market] && !state.markets[r.market].includes(r.topic as LocalTopicId)) {
      state.markets = { ...state.markets, [r.market]: [...state.markets[r.market], r.topic as LocalTopicId] };
    }
    if (state.unsubscribeAll) state.unsubscribeAll = false;
  }
  return { state, savedOn: saved?.savedOn ?? null };
}

export function savePrefs(state: PrefState, savedOn: string) {
  write(PREFS_KEY, { state, savedOn });
  write(SIGNUPS_KEY, null);
}
