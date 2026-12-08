import type { Metadata } from "next";
import { LocalPageShell } from "@/components/layout/local/LocalPageShell";
import { PageIntro } from "@/components/sections/PageIntro";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { FullWidthImage } from "@/components/sections/blocks/FullWidthImage";
import { SplitBlock } from "@/components/sections/blocks/SplitBlock";
import { MediaCardGrid } from "@/components/sections/cards/MediaCardGrid";
import { NewsCardRow } from "@/components/sections/cards/NewsCardRow";
import { SUS_PILLAR_CARDS } from "@/components/sections/cards/presets";
import { SustainabilityPrograms } from "@/components/sections/stats/SustainabilityPrograms";
import { StatRow } from "@/components/sections/stats/StatRow";
import { JP_SUS_PROGRAMS, JP_SUS_PROGRAMS_HEADING, JP_SUS_PROGRESS } from "@/data/site/targets";
import { SUS_FOOTNOTES, SUS_STATS } from "@/data/site/stats";
import { LATEST_HEADINGS, SUS_LATEST } from "@/data/site/latest";
import { SUS_PILLARS_HEADING, SUS_PROOF_POINTS_HEADING, SUS_REPORTS, SUS_STORIES } from "@/data/site/pages/sustainability";
import { JP_SUS_INTRO } from "@/data/site/local/sustainability";

export const metadata: Metadata = { title: "Sustainability | ESR Japan — website prototype" };

/**
 * /jp/sustainability: Local_SustainabilityOverview (2265:307, mobile 2265:669). Local nav: Sustainability.
 * The group overview with Japan progress on "Our programs": a status on each program (4 of 10 completed). The
 * "X of 10 completed" panel stays hidden until 6 or more are completed (summaryFrom).
 */
export default function JapanSustainabilityPage() {
  return (
    <LocalPageShell breadcrumb={[{ label: "Home", href: "/jp" }, { label: "Sustainability", href: null }]}>
      <PageIntro title={JP_SUS_INTRO.title} body={JP_SUS_INTRO.body} />
      <FullWidthImage />
      <SectionHeading title={SUS_PILLARS_HEADING} />
      <MediaCardGrid variant="products3" cards={SUS_PILLAR_CARDS} />
      <SustainabilityPrograms {...JP_SUS_PROGRAMS_HEADING} objectives={JP_SUS_PROGRAMS} progress={JP_SUS_PROGRESS} />
      <SectionHeading variant="bold" title={SUS_PROOF_POINTS_HEADING.title} sub={SUS_PROOF_POINTS_HEADING.sub} />
      <StatRow variant="sus" stats={SUS_STATS} footnotes={SUS_FOOTNOTES} label="Proof points" />
      <SplitBlock title={SUS_REPORTS.title} body={SUS_REPORTS.body} cta={SUS_REPORTS.cta} />
      <SectionHeading {...SUS_STORIES.heading} />
      <NewsCardRow cards={SUS_STORIES.cards} label="Featured sustainability stories" className="pb-12 pt-2 md:pb-16 md:pt-4 lg:pb-[72px] lg:pt-[30px]" />
      <SectionHeading {...LATEST_HEADINGS.sustainability} />
      <NewsCardRow cards={SUS_LATEST} label="Sustainability news" />
    </LocalPageShell>
  );
}
