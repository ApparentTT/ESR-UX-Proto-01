import type { Metadata } from "next";
import { LocalPageShell } from "@/components/layout/local/LocalPageShell";
import { ContactEnquiryForm } from "@/components/sections/forms/ContactEnquiryForm";
import { CONTACT_ENQUIRY_FORM } from "@/data/site/offices";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { SplitStatement } from "@/components/sections/blocks/SplitStatement";
import { BentoAccordion } from "@/components/sections/carousels/BentoAccordion";
import { SplitBlock } from "@/components/sections/blocks/SplitBlock";
import { NewsCardRow } from "@/components/sections/cards/NewsCardRow";
import { MediaCardGrid } from "@/components/sections/cards/MediaCardGrid";
import { FeaturedPropertyCarousel } from "@/components/sections/customers/FeaturedPropertyCarousel";
import { LocalHomeHero } from "@/components/sections/local/LocalHomeHero";
import { LocalKeyStats } from "@/components/sections/local/LocalKeyStats";
import { JP_INVEST } from "@/data/site/local/shared";
import {
  JP_HOME_EXPLORE_CARDS,
  JP_HOME_EXPLORE_HEADING,
  JP_HOME_WHO_WE_ARE,
  SMALL_HOME_HERO,
  SMALL_HOME_LATEST,
  SMALL_HOME_LATEST_HEADING,
  SMALL_HOME_PROPERTIES,
  SMALL_HOME_STATS,
} from "@/data/site/local/home";
import { JP_PORT_OUR_ASSETS } from "@/data/site/local/portfolio";

export const metadata: Metadata = { title: "Home (fewer than 10 properties) | ESR local market — website prototype" };

/**
 * /jp/small-market: the local homepage template for a market with fewer than 10 properties
 * (R2_Local_homepage_<10Properties 2276:814; mobile 1806:22059). Drawn for Greater China; shown in the local
 * site frame. Unlike the >10 template there is no property search entry or featured grid: the market's
 * properties show as a carousel.
 */
export default function SmallMarketHomePage() {
  return (
    <LocalPageShell>
      {/* Hero (h1) */}
      <LocalHomeHero {...SMALL_HOME_HERO} />
      {/* Who we are */}
      <SplitStatement {...JP_HOME_WHO_WE_ARE} />
      {/* Properties: the market's few properties as a carousel */}
      <FeaturedPropertyCarousel {...SMALL_HOME_PROPERTIES} />
      {/* Scale that delivers: Group / Local toggle */}
      <LocalKeyStats {...SMALL_HOME_STATS} />
      {/* Our asset classes */}
      <BentoAccordion {...JP_PORT_OUR_ASSETS} currentHref="/jp/small-market" />
      {/* Invest with ESR */}
      <SplitBlock {...JP_INVEST} />
      {/* The latest from Greater China */}
      <SectionHeading {...SMALL_HOME_LATEST_HEADING} />
      <NewsCardRow cards={SMALL_HOME_LATEST} />
      {/* Explore more about us */}
      <SectionHeading title={JP_HOME_EXPLORE_HEADING} />
      <MediaCardGrid variant="explore2" cards={JP_HOME_EXPLORE_CARDS} />
      {/* "Send us a message": the general enquiry above the footer (Forms Journey 10, as on Contact us) */}
      <ContactEnquiryForm {...CONTACT_ENQUIRY_FORM} id="send-us-a-message" />
    </LocalPageShell>
  );
}
