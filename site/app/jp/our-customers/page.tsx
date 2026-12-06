import type { Metadata } from "next";
import { LocalPageShell } from "@/components/layout/local/LocalPageShell";
import { PageIntro } from "@/components/sections/PageIntro";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { MediaCardGrid } from "@/components/sections/cards/MediaCardGrid";
import { BentoAccordion } from "@/components/sections/carousels/BentoAccordion";
import { LogoMarquee } from "@/components/sections/carousels/LogoMarquee";
import { CustomerStats } from "@/components/sections/customers/CustomerStats";
import { DevelopmentCapability } from "@/components/sections/customers/DevelopmentCapability";
import { FeaturedPropertyCarousel } from "@/components/sections/customers/FeaturedPropertyCarousel";
import { IndustryExplorer } from "@/components/sections/customers/IndustryExplorer";
import { ContactCtaBand } from "@/components/sections/forms/ContactCtaBand";
import { JP_PORT_OUR_ASSETS } from "@/data/site/local/portfolio";
import {
  JP_CUSTOMERS_CONTACT_CTA,
  JP_CUSTOMERS_DEV_CAPABILITY,
  JP_CUSTOMERS_FEATURED,
  JP_CUSTOMERS_INDUSTRIES,
  JP_CUSTOMERS_INTRO,
  JP_CUSTOMERS_STATS,
  JP_CUSTOMERS_STORIES,
  JP_CUSTOMERS_STORIES_HEADING,
  JP_CUSTOMERS_TRUSTED,
} from "@/data/site/local/our-customers";

export const metadata: Metadata = { title: "Our customers | ESR Japan — website prototype" };

/**
 * /jp/our-customers: Local_OurCustomers (Figma 1289:110887; mobile 1289:110895), drawn for Australia and New Zealand
 * and shown here for Japan. Local nav: About.
 */
export default function JapanOurCustomersPage() {
  return (
    <LocalPageShell breadcrumb={[{ label: "Home", href: "/jp" }, { label: "About", href: "/jp/about" }, { label: "Our customers", href: null }]}>
      <PageIntro title={JP_CUSTOMERS_INTRO.title} body={JP_CUSTOMERS_INTRO.body} pb="lg" />
      <IndustryExplorer {...JP_CUSTOMERS_INDUSTRIES} />
      <CustomerStats {...JP_CUSTOMERS_STATS} />
      <LogoMarquee {...JP_CUSTOMERS_TRUSTED} />
      {/* Featured customer stories (inert), grey band */}
      <SectionHeading title={JP_CUSTOMERS_STORIES_HEADING} bg="surface" />
      <MediaCardGrid variant="featured3" bg="surface" cards={JP_CUSTOMERS_STORIES} />
      {/* Featured Properties carousel + Search all properties */}
      <FeaturedPropertyCarousel {...JP_CUSTOMERS_FEATURED} />
      <DevelopmentCapability {...JP_CUSTOMERS_DEV_CAPABILITY} />
      {/* Our asset classes: the Japan bento */}
      <BentoAccordion {...JP_PORT_OUR_ASSETS} />
      {/* Talk to us about your next facility (white band) → /contact */}
      <ContactCtaBand {...JP_CUSTOMERS_CONTACT_CTA} />
    </LocalPageShell>
  );
}
