import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { ContactEnquiryForm } from "@/components/sections/forms/ContactEnquiryForm";
import { CONTACT_ENQUIRY_FORM } from "@/data/site/offices";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { HomeHero } from "@/components/sections/blocks/HomeHero";
import { SplitStatement } from "@/components/sections/blocks/SplitStatement";
import { BentoAccordion } from "@/components/sections/carousels/BentoAccordion";
import { SplitBlock } from "@/components/sections/blocks/SplitBlock";
import { FeatureBand } from "@/components/sections/blocks/FeatureBand";
import { StatRow } from "@/components/sections/stats/StatRow";
import { MarketCards } from "@/components/sections/cards/MarketCards";
import { NewsCardRow } from "@/components/sections/cards/NewsCardRow";
import { MediaCardGrid } from "@/components/sections/cards/MediaCardGrid";
import { SpaceReportBand } from "@/components/sections/home/SpaceReportBand";
import { HOME_EXPLORE_CARDS } from "@/components/sections/cards/presets";
import { HOME_STATS, HOME_FOOTNOTES } from "@/data/site/stats";
import { PORT_OUR_ASSETS } from "@/data/site/bentoAccordion";
import { HOME_LATEST, LATEST_HEADINGS } from "@/data/site/latest";
import {
  HOME_HERO,
  HOME_WHO_WE_ARE,
  HOME_SCALE_HEADING,
  HOME_INVEST,
  HOME_CASE_STUDY,
  HOME_EXPLORE_HEADING,
  HOME_SPACE_REPORT,
} from "@/data/site/pages/home";

export const metadata: Metadata = { title: "Home | ESR — website prototype" };

/** `/` HOME (specs/home.md, inventory §4). */
export default function HomePage() {
  return (
    <PageShell>
      {/* §1 */}
      <HomeHero {...HOME_HERO} />

      {/* §2 Who we are */}
      <SplitStatement {...HOME_WHO_WE_ARE} />

      {/* §3 Scale that delivers + stats */}
      <SectionHeading variant="eyebrow" {...HOME_SCALE_HEADING} />
      <StatRow variant="home" stats={HOME_STATS} footnotes={HOME_FOOTNOTES} label="Scale that delivers" />

      {/* §4 "Our asset classes": the Portfolio bento */}
      <BentoAccordion {...PORT_OUR_ASSETS} currentHref="/" />

      {/* §5 Explore our markets */}
      <MarketCards />

      {/* §6 Invest with ESR */}
      <SplitBlock {...HOME_INVEST} />

      {/* §7 Case study carousel */}
      <FeatureBand controls="carousel-lg" {...HOME_CASE_STUDY} />

      {/* §8 The latest */}
      <SectionHeading {...LATEST_HEADINGS.home} />
      <NewsCardRow cards={HOME_LATEST} />

      {/* §9 Explore more about us */}
      <SectionHeading title={HOME_EXPLORE_HEADING} />
      <MediaCardGrid variant="explore2" cards={HOME_EXPLORE_CARDS} />
      {/* "Send us a message": the general enquiry above the footer (Forms Journey 10, as on Contact us) */}
      <ContactEnquiryForm {...CONTACT_ENQUIRY_FORM} id="send-us-a-message" />
      {/* Group Space Report download (Space Report — Band 2188:34411), between the sign-up and the footer */}
      <SpaceReportBand {...HOME_SPACE_REPORT} />
    </PageShell>
  );
}
