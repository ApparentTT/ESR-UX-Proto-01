import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageIntro } from "@/components/sections/PageIntro";
import { LeaderCards } from "@/components/sections/blocks/LeaderCards";
import { InfoCardSection } from "@/components/sections/infocards/InfoCardSection";
import { MediaCardGrid } from "@/components/sections/cards/MediaCardGrid";
import { LEAD_LEARN_MORE_CARDS } from "@/components/sections/cards/presets";
import { LEADERS, LEADER_GROUP_TITLES } from "@/data/site/leaders";
import { LEAD_REITS } from "@/data/site/reitInfo";
import { LEAD_INTRO } from "@/data/site/pages/about-leadership";

export const metadata: Metadata = { title: "Our leadership | ESR — website prototype" };

const GROUPS = LEADER_GROUP_TITLES.map((title) => ({ title, leaders: LEADERS.filter((l) => l.group === title) }));

/** /about/leadership (LEAD): Group_OurLeadership (1340:75214, mobile 1340:75215). Header active item: About. */
export default function LeadershipPage() {
  return (
    <PageShell breadcrumb={[{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Our leadership", href: null }]}>
      {/* Display intro: Bold 48 title, 20px muted sub (820 wide) */}
      <PageIntro variant="display" subSize={20} pb="md" title={LEAD_INTRO.title} body={LEAD_INTRO.body} />
      {/* "Leaders" (1918:187): Chair and Co-founders share a row, then the executive team four across.
          "Read full bio" opens the bio drawer (1916:22725; full-screen sheet on mobile, 1920:22671). */}
      <LeaderCards groups={GROUPS} sharedRow={2} />
      {/* "Our REITs": surface band, 4 white cards; "lorem.ipsum.com" is inert */}
      <InfoCardSection {...LEAD_REITS} id="our-reits" />
      {/* Link cards, no section heading. The card titles are h2s so they do not sit under "Our REITs" in the outline. */}
      <MediaCardGrid variant="learnMore3" cards={LEAD_LEARN_MORE_CARDS} cardHeadingLevel="h2" />
    </PageShell>
  );
}
