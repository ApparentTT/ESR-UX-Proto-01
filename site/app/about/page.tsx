import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageIntro } from "@/components/sections/PageIntro";
import { FullWidthImage } from "@/components/sections/blocks/FullWidthImage";
import { SplitBlock } from "@/components/sections/blocks/SplitBlock";
import { FeatureBand } from "@/components/sections/blocks/FeatureBand";
import { StatRow } from "@/components/sections/stats/StatRow";
import { MediaCardGrid } from "@/components/sections/cards/MediaCardGrid";
import { ABOUT_FEATURED_CARDS } from "@/components/sections/cards/presets";
import { ABOUT_STAT_ROWS, ABOUT_FOOTNOTES } from "@/data/site/stats";
import { ABOUT_INTRO, ABOUT_LEADERSHIP, ABOUT_PROVEN_CAPABILITY } from "@/data/site/pages/about";

export const metadata: Metadata = { title: "About us | ESR — website prototype" };

/** /about (ABOUT): R2_Group_About (1347:76904, mobile 1347:76905). Header active item: About. */
export default function AboutPage() {
  return (
    <PageShell breadcrumb={[{ label: "Home", href: "/" }, { label: "About", href: null }]}>
      <PageIntro title={ABOUT_INTRO.title} body={ABOUT_INTRO.body} />
      {/* Full-width image (the hidden "Key funds" column is not built) */}
      <FullWidthImage size="tall" />
      {/* Two stat rows (row 2 duplicates row 1, as drawn) + footnotes without a rule */}
      <StatRow variant="about" rows={ABOUT_STAT_ROWS} footnotes={ABOUT_FOOTNOTES} />
      {/* "Our Leadership": text + image, links out to /about/leadership */}
      <SplitBlock title={ABOUT_LEADERSHIP.title} body={ABOUT_LEADERSHIP.body} cta={ABOUT_LEADERSHIP.cta} />
      {/* "Proven capability" static band */}
      <FeatureBand controls="none" {...ABOUT_PROVEN_CAPABILITY} />
      {/* Featured cards: Our people / Our customers / News and insights, on white. No section heading, so the card titles are h2. */}
      <MediaCardGrid variant="featured3" cards={ABOUT_FEATURED_CARDS} cardHeadingLevel="h2" />
    </PageShell>
  );
}
