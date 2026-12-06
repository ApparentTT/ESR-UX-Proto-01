import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/layout/Container";
import { PageIntro } from "@/components/sections/PageIntro";
import { Button } from "@/components/ui/Button";
import { T } from "@/components/ui/type";
import { MarketCarousel } from "@/components/sections/carousels/MarketCarousel";
import { QuoteCarousel } from "@/components/sections/carousels/QuoteCarousel";
import { LogoMarquee } from "@/components/sections/carousels/LogoMarquee";
import { SplitBlock } from "@/components/sections/blocks/SplitBlock";
import { BentoAccordion } from "@/components/sections/carousels/BentoAccordion";
import { Accordion } from "@/components/sections/listings/Accordion";
import { FormBlock } from "@/components/sections/forms/FormBlock";
import { SpaceReportBand } from "@/components/sections/property/SpaceReportBand";
import { PROP_CUSTOMER_QUOTES } from "@/data/site/quoteCarousels";
import { PROP_CUSTOMERS } from "@/data/site/logoMarquees";
import { PORTFOLIO_FAQ } from "@/data/site/documents";
import { PROP_OUR_ASSETS } from "@/data/site/bentoAccordion";
import { INVEST_WITH_ESR, PROP_INTRO } from "@/data/site/pages/portfolio";
import { PROP_EXPLORE, PROP_INTRO_CTA, PROP_MARKETS, SPACE_REPORT_BAND } from "@/data/site/pages/properties";

export const metadata: Metadata = { title: "Properties | ESR — website prototype" };

/** /portfolio/properties (PROP): R2_Group_Properties (Figma 1347:69174; mobile 1347:69175). Header active item: Our portfolio. */
export default function PortfolioPropertiesPage() {
  return (
    <PageShell breadcrumb={[{ label: "Home", href: "/" }, { label: "Our portfolio", href: "/portfolio" }, { label: "Properties", href: null }]}>
      {/* §1–2 intro + "Explore our portfolio" (1110:70411): 72px under the body, 72px under the button */}
      <PageIntro title={PROP_INTRO.title} body={PROP_INTRO.body} pb="lg">
        <div className="md:pt-4 lg:pt-10">
          <Button href={PROP_INTRO_CTA.href} className="w-full md:w-auto">
            {PROP_INTRO_CTA.label}
          </Button>
        </div>
      </PageIntro>
      {/* §3 heading + "Search available properties" into the property search (1110:67461): 72 top, 30 under the button */}
      <section aria-labelledby="prop-explore" className="bg-white pb-6 pt-12 md:pt-16 lg:pb-[30px] lg:pt-[72px]">
        <Container>
          <div className="max-w-[893px] lg:pr-[120px]">
            <h2 id="prop-explore" className={T.h40m}>
              {PROP_EXPLORE.title}
            </h2>
            <p className="mt-4 text-[16px] leading-6 text-muted lg:mt-5 lg:text-[18px] lg:leading-7">{PROP_EXPLORE.sub}</p>
          </div>
          <Button href={PROP_EXPLORE.cta.href} variant="secondary" className="mt-6 w-full md:w-auto lg:mt-8">
            {PROP_EXPLORE.cta.label}
          </Button>
        </Container>
      </section>
      {/* §4 market carousel ("View available space") */}
      <MarketCarousel {...PROP_MARKETS} />
      {/* §5 customer quotes */}
      <QuoteCarousel {...PROP_CUSTOMER_QUOTES} />
      {/* §6 customer logos */}
      <LogoMarquee {...PROP_CUSTOMERS} />
      {/* §7 */}
      <SplitBlock {...INVEST_WITH_ESR} />
      {/* §8 "Our asset classes" (without this page's own Properties sub-card) */}
      <BentoAccordion {...PROP_OUR_ASSETS} />
      {/* §10 */}
      <Accordion {...PORTFOLIO_FAQ} />
      {/* §11 "Get the monthly space report" (1110:67574) */}
      <FormBlock variant="spaceReport" />
      {/* §12 "Space Report — Band" (2188:38355) */}
      <SpaceReportBand {...SPACE_REPORT_BAND} />
    </PageShell>
  );
}
