import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageIntro } from "@/components/sections/PageIntro";
import { FullWidthImage } from "@/components/sections/blocks/FullWidthImage";
import { SplitBlock } from "@/components/sections/blocks/SplitBlock";
import { MediaCardGrid } from "@/components/sections/cards/MediaCardGrid";
import { SGOV_GOVERN_CARDS, SGOV_GOVERN_HEADING } from "@/components/sections/cards/presets";
import { DataPackDownload } from "@/components/sections/listings/DataPackDownload";
import { DocumentList } from "@/components/sections/listings/DocumentList";
import { SGOV_POLICIES } from "@/data/site/documents";
import { SGOV_DATA_PACK, SGOV_INTRO, SGOV_SUSTAINABILITY } from "@/data/site/pages/sustainability";

export const metadata: Metadata = { title: "Governance and management | ESR — website prototype" };

/**
 * /sustainability/governance (SGOV): Group_SustainabilityGovernanceAndManagement (1289:101642, mobile 1289:101676).
 * Header active item: Sustainability.
 */
export default function SustainabilityGovernancePage() {
  return (
    <PageShell breadcrumb={[{ label: "Home", href: "/" }, { label: "Sustainability", href: "/sustainability" }, { label: "Governance and management", href: null }]}>
      <PageIntro title={SGOV_INTRO.title} body={SGOV_INTRO.body} />
      {/* "Our governance approach" image (its text block is hidden in Figma) */}
      <FullWidthImage />
      {/* "How we govern sustainability": inline SemiBold 24 heading + 3 static cards */}
      <MediaCardGrid variant="products3" heading={SGOV_GOVERN_HEADING} cards={SGOV_GOVERN_CARDS} />
      {/* "Sustainability data": 2025 ESG data pack download (inert) */}
      <DataPackDownload {...SGOV_DATA_PACK} />
      {/* "Policies": ESG policy only, inert PDF */}
      <DocumentList variant="singleRows" {...SGOV_POLICIES} />
      {/* "Sustainability at ESR" → /sustainability */}
      <SplitBlock title={SGOV_SUSTAINABILITY.title} body={SGOV_SUSTAINABILITY.body} cta={SGOV_SUSTAINABILITY.cta} />
    </PageShell>
  );
}
