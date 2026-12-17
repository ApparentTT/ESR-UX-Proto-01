import type { Metadata } from "next";
import { PreferenceCentre } from "@/components/sections/forms/PreferenceCentre";

export const metadata: Metadata = { title: "Preference centre | ESR — website prototype" };

/**
 * /preferences: the Preference centre (Figma Forms page 2261:402: desktop 2261:404, mobile 2261:623), reached
 * from "Preference centre" in the enquiry opt-in copy. Standalone, with the drawn logo-only header and slim
 * footer. ?market=japan (the links from the Japan pages) shows Japan as the local market; otherwise the drawn
 * Australia & New Zealand. ?comms=full brings back the later-phase Email / Mobile / Both choice.
 */
export default async function PreferencesPage({ searchParams }: { searchParams: Promise<{ market?: string; comms?: string }> }) {
  const { market, comms } = await searchParams;
  return <PreferenceCentre localMarket={market === "japan" ? "japan" : "anz"} fullComms={comms === "full"} />;
}
