import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageIntro } from "@/components/sections/PageIntro";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { SplitBlock } from "@/components/sections/blocks/SplitBlock";
import { SplitText } from "@/components/sections/blocks/SplitText";
import { ValueCards } from "@/components/sections/infocards/ValueCards";
import { FundCards } from "@/components/sections/infocards/FundCards";
import { BentoAccordion } from "@/components/sections/carousels/BentoAccordion";
import { NewsCardRow } from "@/components/sections/cards/NewsCardRow";
import { FormBlock } from "@/components/sections/forms/FormBlock";
import { Accordion } from "@/components/sections/listings/Accordion";
import { AI_OUR_ASSETS } from "@/data/site/bentoAccordion";
import { INV_LATEST, LATEST_HEADINGS } from "@/data/site/latest";
import { PORTFOLIO_FAQ } from "@/data/site/documents";
import {
  AI_FUND_ASSETS,
  AI_FUND_MANDATE,
  AI_INTRO,
  AI_INVEST,
  AI_LEADERSHIP,
  AI_ROLE,
  AI_VALUES,
} from "@/data/site/pages/adjacent-infrastructure";

export const metadata: Metadata = { title: "Adjacent infrastructure | ESR — website prototype" };

/** /portfolio/adjacent-infrastructure: Group_AdjacentInfrastructure (2276:815, mob 2184:24265). */
export default function AdjacentInfrastructurePage() {
  return (
    <PageShell breadcrumb={[{ label: "Home", href: "/" }, { label: "Adjacent infrastructure", href: null }]}>
      {/* Hero */}
      <PageIntro title={AI_INTRO.title} body={AI_INTRO.body} />
      {/* "Role of Adjacent Infrastructure": image left */}
      <SplitBlock {...AI_ROLE} imageSide="left" leftLayout="equal" />
      {/* "Our values": four white cards on a surface band */}
      <ValueCards {...AI_VALUES} />
      {/* "Fund mandate" 50/50 */}
      <SplitText {...AI_FUND_MANDATE} id="fund-mandate" />
      {/* "Assets within the fund": three business cards (links inert) */}
      <FundCards {...AI_FUND_ASSETS} />
      {/* "Invest with ESR" */}
      <SplitBlock {...AI_INVEST} />
      {/* "Our asset classes": Industrial and logistics open, Data centres on the right (no Adjacent infrastructure tile) */}
      <BentoAccordion {...AI_OUR_ASSETS} />
      {/* "The latest from across our markets" */}
      <SectionHeading {...LATEST_HEADINGS.investors} />
      <NewsCardRow cards={INV_LATEST} />
      {/* "Our Leadership": link out to the group leadership page */}
      <SplitBlock {...AI_LEADERSHIP} />
      {/* Enquiry form */}
      <FormBlock variant="adjacentEnquiry" />
      {/* FAQs */}
      <Accordion {...PORTFOLIO_FAQ} />
    </PageShell>
  );
}
