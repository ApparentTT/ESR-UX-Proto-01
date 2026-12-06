import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageIntro } from "@/components/sections/PageIntro";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { MediaCardGrid } from "@/components/sections/cards/MediaCardGrid";
import { BentoAccordion } from "@/components/sections/carousels/BentoAccordion";
import { LogoMarquee } from "@/components/sections/carousels/LogoMarquee";
import { CustomerStats } from "@/components/sections/customers/CustomerStats";
import { DevelopmentCapability } from "@/components/sections/customers/DevelopmentCapability";
import { IndustryExplorer } from "@/components/sections/customers/IndustryExplorer";
import { ContactCtaBand } from "@/components/sections/forms/ContactCtaBand";
import { PORT_OUR_ASSETS } from "@/data/site/bentoAccordion";
import {
  CUSTOMERS_CONTACT_CTA,
  CUSTOMERS_DEV_CAPABILITY,
  CUSTOMERS_INDUSTRIES,
  CUSTOMERS_INTRO,
  CUSTOMERS_STATS,
  CUSTOMERS_STORIES,
  CUSTOMERS_STORIES_HEADING,
  CUSTOMERS_TRUSTED,
} from "@/data/site/pages/our-customers";

export const metadata: Metadata = { title: "Our customers | ESR — website prototype" };

/** /about/our-customers: Group_OurCustomers (Figma 1289:110877; mobile 1289:110885). Header active item: About. */
export default function OurCustomersPage() {
  return (
    <PageShell breadcrumb={[{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Our customers", href: null }]}>
      <PageIntro title={CUSTOMERS_INTRO.title} body={CUSTOMERS_INTRO.body} pb="md" />
      {/* Industries we serve: pick an industry to see its detail panel */}
      <IndustryExplorer {...CUSTOMERS_INDUSTRIES} />
      <CustomerStats {...CUSTOMERS_STATS} />
      {/* Trusted by businesses across Asia Pacific (no "Explore more" button) */}
      <LogoMarquee {...CUSTOMERS_TRUSTED} />
      {/* Featured customer stories (inert) */}
      <SectionHeading title={CUSTOMERS_STORIES_HEADING} />
      <MediaCardGrid variant="featured3" cards={CUSTOMERS_STORIES} />
      {/* Our development capability: six building types, one open at a time */}
      <DevelopmentCapability {...CUSTOMERS_DEV_CAPABILITY} />
      {/* Our asset classes: the Portfolio bento */}
      <BentoAccordion {...PORT_OUR_ASSETS} />
      {/* Talk to us about your next facility → /contact */}
      <ContactCtaBand {...CUSTOMERS_CONTACT_CTA} />
    </PageShell>
  );
}
