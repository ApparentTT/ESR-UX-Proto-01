import type { Metadata } from "next";
import { LocalPageShell } from "@/components/layout/local/LocalPageShell";
import { PageIntro } from "@/components/sections/PageIntro";
import { LeaderCards } from "@/components/sections/blocks/LeaderCards";
import { InfoCardSection } from "@/components/sections/infocards/InfoCardSection";
import { MarketCtaStrip } from "@/components/sections/news/MarketCtaStrip";
import { LEAD_REITS } from "@/data/site/reitInfo";
import { JP_LEADERS, JP_LEAD_GROUP_PROMO, JP_LEAD_INTRO } from "@/data/site/local/leadership";

export const metadata: Metadata = { title: "Our leadership | ESR Japan — website prototype" };

/** /jp/leadership: Local_OurLeadership (Primary wireframes 1340:75216, mobile 1340:75217). Local nav: About. */
export default function JapanLeadershipPage() {
  return (
    <LocalPageShell breadcrumb={[{ label: "Home", href: "/jp" }, { label: "About", href: "/jp/about" }, { label: "Our leadership", href: null }]}>
      <PageIntro variant="display" subSize={20} pb="md" title={JP_LEAD_INTRO.title} body={JP_LEAD_INTRO.body} />
      {/* "Japan leadership" (1918:397): 4 leader cards with a short bio; "Read full bio" opens the bio drawer */}
      <LeaderCards groups={[{ title: JP_LEADERS[0]?.group, leaders: JP_LEADERS }]} showSummary className="pt-8 lg:pt-16" />
      {/* "Group leadership" promo → group Our leadership */}
      <MarketCtaStrip
        market="ESR group"
        headingTemplate={JP_LEAD_GROUP_PROMO.title}
        sub={JP_LEAD_GROUP_PROMO.sub}
        showNote={false}
        buttonTemplate={JP_LEAD_GROUP_PROMO.cta.label}
        href={JP_LEAD_GROUP_PROMO.cta.href}
      />
      <InfoCardSection {...LEAD_REITS} id="our-reits" />
    </LocalPageShell>
  );
}
