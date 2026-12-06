import type { Metadata } from "next";
import { LocalPageShell } from "@/components/layout/local/LocalPageShell";
import { PageIntro } from "@/components/sections/PageIntro";
import { BentoAccordion } from "@/components/sections/carousels/BentoAccordion";
import { FeatureBand } from "@/components/sections/blocks/FeatureBand";
import { LogoMarquee } from "@/components/sections/carousels/LogoMarquee";
import { SplitBlock } from "@/components/sections/blocks/SplitBlock";
import { FormBlock } from "@/components/sections/forms/FormBlock";
import { FeaturedPropertyCarousel } from "@/components/sections/customers/FeaturedPropertyCarousel";
import { CountryToggleMap } from "@/components/sections/local/CountryToggleMap";
import { LocalKeyStats } from "@/components/sections/local/LocalKeyStats";
import { PORT_CUSTOMERS } from "@/data/site/logoMarquees";
import { JP_INVEST } from "@/data/site/local/shared";
import {
  AU_PORT_FEATURED,
  AU_PORT_MAP_STATS,
  AU_PORT_MAP_VIEWS,
  JP_PORT_CASE_STUDY_BAND,
  JP_PORT_INTRO,
  JP_PORT_OUR_ASSETS,
  JP_PORT_STATS,
} from "@/data/site/local/portfolio";

export const metadata: Metadata = { title: "Our portfolio (Australia) | ESR local market — website prototype" };

/**
 * /jp/portfolio/australia: the local portfolio overview for a market with states (R2_local_PortfolioOverview
 * 1347:60550; mobile 1347:60551 and the New Zealand state 1806:23163). Drawn for Australia inside the local
 * frame: "We span" with the Australia / New Zealand map, then the Japan overview's sections, with the
 * featured properties as a carousel.
 */
export default function AustraliaPortfolioPage() {
  return (
    <LocalPageShell
      breadcrumb={[
        { label: "Home", href: "/jp" },
        { label: "Our portfolio", href: null },
      ]}
    >
      {/* Portfolio overview (h1) */}
      <PageIntro title={JP_PORT_INTRO.title} body={JP_PORT_INTRO.body} />
      {/* We span + Australia / New Zealand map */}
      <CountryToggleMap stats={AU_PORT_MAP_STATS} views={AU_PORT_MAP_VIEWS} />
      {/* Our asset classes */}
      <BentoAccordion {...JP_PORT_OUR_ASSETS} />
      {/* Scale that delivers */}
      <LocalKeyStats {...JP_PORT_STATS} />
      {/* Featured properties and Development: carousel */}
      <FeaturedPropertyCarousel {...AU_PORT_FEATURED} />
      {/* Case study carousel */}
      <FeatureBand controls="carousel-lg" {...JP_PORT_CASE_STUDY_BAND} />
      {/* Our customers */}
      <LogoMarquee {...PORT_CUSTOMERS} />
      {/* Invest with ESR */}
      <SplitBlock {...JP_INVEST} />
      {/* Newsletter */}
      <FormBlock variant="spaceReportLocal" />
    </LocalPageShell>
  );
}
