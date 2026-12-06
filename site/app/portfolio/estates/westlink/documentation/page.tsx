import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/layout/Container";
import { PageIntro } from "@/components/sections/PageIntro";
import { Breadcrumb } from "@/components/sections/local/LocalIntro";
import { DocumentCategories } from "@/components/sections/estate/DocumentCategories";
import { FormBlock } from "@/components/sections/forms/FormBlock";
import { Accordion } from "@/components/sections/listings/Accordion";
import { PORTFOLIO_FAQ } from "@/data/site/documents";
import { ESTATE_DOCS as D } from "@/data/site/pages/estate-westlink";

export const metadata: Metadata = { title: "Planning documentation | Westlink Industry Park | ESR — website prototype" };

/**
 * /portfolio/estates/westlink/documentation: the planning documentation page template, "Group_Documentation page"
 * (Figma 2276:816; mobile 2187:27156), opened from the Estate leasing page's "Planning documentation" card. Group
 * shell (header active item: Our portfolio). The breadcrumb leads back to the estate page.
 */
export default function WestlinkDocumentationPage() {
  return (
    <PageShell>
      <Container className="pt-5">
        <Breadcrumb items={D.breadcrumb} />
      </Container>
      <PageIntro title={D.title} body={D.body} />
      {D.sections.map((s) => (
        <DocumentCategories key={s.id} {...s} />
      ))}
      {/* "Form — Form" (2187:29956) */}
      <FormBlock variant="documentationEnquiry" />
      <Accordion {...PORTFOLIO_FAQ} />
    </PageShell>
  );
}
