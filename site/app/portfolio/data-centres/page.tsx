import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageIntro } from "@/components/sections/PageIntro";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { FullWidthImage } from "@/components/sections/blocks/FullWidthImage";
import { DataCentreMap } from "@/components/sections/map/DataCentreMap";
import { ExpandingCards } from "@/components/sections/infocards/ExpandingCards";
import { StatRow } from "@/components/sections/stats/StatRow";
import { FeatureBand } from "@/components/sections/blocks/FeatureBand";
import { MediaCardGrid } from "@/components/sections/cards/MediaCardGrid";
import { DC_STORY_CARDS } from "@/components/sections/cards/presets";
import { BentoAccordion } from "@/components/sections/carousels/BentoAccordion";
import { SplitBlock } from "@/components/sections/blocks/SplitBlock";
import { FormBlock } from "@/components/sections/forms/FormBlock";
import { DC_CAPACITY_MAP, DC_ENQUIRY_ID } from "@/data/site/dcCapacity";
import { DC_FEATURES, DC_FEATURES_HEADING } from "@/data/site/featuresBenefits";
import { DC_FOOTNOTES, DC_STATS } from "@/data/site/stats";
import { DC_EXPLORE_PORTFOLIO } from "@/data/site/bentoAccordion";
import { DC_INTRO, DC_LEADERSHIP, DC_STORIES_HEADING, DC_SUSTAINABLE_APPROACH } from "@/data/site/pages/data-centres";

export const metadata: Metadata = { title: "Data centres | ESR — website prototype" };

/** /portfolio/data-centres (DC): Group_DataCentres (1273:93163, mob 1273:93164). Header active item: Our portfolio. */
export default function PortfolioDataCentresPage() {
  return (
    <PageShell breadcrumb={[{ label: "Home", href: "/" }, { label: "Our portfolio", href: "/portfolio" }, { label: "Data centres", href: null }]}>
      {/* §1 text-only intro */}
      <PageIntro title={DC_INTRO.title} body={DC_INTRO.body} />
      {/* §2 overview image 1306 x 500 */}
      <FullWidthImage />
      {/* §3 "Data centre capacity": interactive market map (DataCentreMap 2272:2; replaces the static group pipeline) */}
      <DataCentreMap {...DC_CAPACITY_MAP} />
      {/* §4 "Features and benefits" heading + expanding cards (the h2 names the cards region) */}
      <SectionHeading title={<span id="features-heading">{DC_FEATURES_HEADING}</span>} />
      <ExpandingCards items={DC_FEATURES} labelledBy="features-heading" />
      {/* §5 track-record stat row (no top padding: follows the cards) */}
      <StatRow variant="dc" stats={DC_STATS} footnotes={DC_FOOTNOTES} />
      {/* §6 static band */}
      <FeatureBand {...DC_SUSTAINABLE_APPROACH} />
      {/* §7 stories */}
      <SectionHeading title={DC_STORIES_HEADING} />
      <MediaCardGrid variant="story3" cards={DC_STORY_CARDS} />
      {/* §8 "Our asset classes": Adjacent infrastructure featured, Industrial and logistics on the right (no Data centres tile) */}
      <BentoAccordion {...DC_EXPLORE_PORTFOLIO} />
      {/* §9 link out to the data centre leadership page */}
      <SplitBlock {...DC_LEADERSHIP} />
      {/* §10 enquiry form; "Enquire about capacity" on the map scrolls here (the contact person band is hidden in Figma) */}
      <FormBlock variant="dcEnquiry" id={DC_ENQUIRY_ID} />
    </PageShell>
  );
}
