import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageIntro } from "@/components/sections/PageIntro";
import { FullWidthImage } from "@/components/sections/blocks/FullWidthImage";
import { DocumentList } from "@/components/sections/listings/DocumentList";
import { ContactCtaBand } from "@/components/sections/forms/ContactCtaBand";
import { CGOV_DOCUMENTS } from "@/data/site/documents";
import { CGOV_INTRO, CGOV_SUSTAINABILITY } from "@/data/site/pages/about-corporate-governance";

export const metadata: Metadata = { title: "Corporate governance | ESR — website prototype" };

/** /about/corporate-governance (CGOV): Group_CorporateGovernance (1273:84101, mobile 1273:84102). Header active item: About. */
export default function CorporateGovernancePage() {
  return (
    <PageShell breadcrumb={[{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Corporate governance", href: null }]}>
      {/* Default intro (no bottom padding; the image block supplies the space) */}
      <PageIntro title={CGOV_INTRO.title} body={CGOV_INTRO.body} />
      {/* "Approach": image only (its text column is hidden in the wireframe) */}
      <FullWidthImage />
      {/* "Documents": 3 groups of download rows (all inert) + footnote */}
      <DocumentList variant="downloadRows" {...CGOV_DOCUMENTS} />
      {/* "Sustainability governance" band → /sustainability/governance (the leadership teaser is hidden in Figma) */}
      <ContactCtaBand {...CGOV_SUSTAINABILITY} />
    </PageShell>
  );
}
