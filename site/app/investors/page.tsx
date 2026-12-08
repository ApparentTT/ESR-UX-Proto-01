import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageIntro } from "@/components/sections/PageIntro";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { FullWidthImage } from "@/components/sections/blocks/FullWidthImage";
import { TrackRecord } from "@/components/sections/stats/TrackRecord";
import { ProductSuite } from "@/components/sections/infocards/ProductSuite";
import { FlagshipFundCarousel } from "@/components/sections/infocards/FlagshipFundCarousel";
import { LogoMarquee } from "@/components/sections/carousels/LogoMarquee";
import { NewsCardRow } from "@/components/sections/cards/NewsCardRow";
import { FormBlock } from "@/components/sections/forms/FormBlock";
import { TRACK_RECORD } from "@/data/site/trackRecord";
import { INV_PRODUCT_SUITE } from "@/data/site/productSuite";
import { INV_FLAGSHIP_FUNDS } from "@/data/site/flagshipFunds";
import { INV_ENQUIRY_ID, INV_INTRO } from "@/data/site/pages/investors";
import { INV_INVESTORS } from "@/data/site/logoMarquees";
import { INV_LATEST, LATEST_HEADINGS } from "@/data/site/latest";

export const metadata: Metadata = { title: "Invest with ESR | ESR — website prototype" };

/** /investors (INV): Group_InvestWithESR (1289:99831, mob 1289:99832). Header active item: Investment management. */
export default function InvestorsPage() {
  return (
    <PageShell breadcrumb={[{ label: "Home", href: "/" }, { label: "Investment management", href: null }]}>
      {/* §1 */}
      <PageIntro title={INV_INTRO.title} body={INV_INTRO.body} />
      {/* §2 "Strategy" image (the hidden text column is not built) */}
      <FullWidthImage />
      {/* §3 "Our investment track record": bold5 stats (the AUM chart was removed) */}
      <TrackRecord {...TRACK_RECORD} />
      {/* §4 "Investment product suite": six product types + the listed REITs panel (REITs link out) */}
      <ProductSuite {...INV_PRODUCT_SUITE} />
      {/* §5 "Flagship funds by product type": six product types in a carousel, Enquire goes to the form (id flagship-funds:
          the header and footer "Our funds" links land here) */}
      <FlagshipFundCarousel {...INV_FLAGSHIP_FUNDS} enquiryId={INV_ENQUIRY_ID} />
      {/* §6 "Our investors" logo strip */}
      <LogoMarquee {...INV_INVESTORS} />
      {/* §7 "The latest from across our markets" */}
      <SectionHeading {...LATEST_HEADINGS.investors} />
      <NewsCardRow cards={INV_LATEST} />
      {/* §8 */}
      <FormBlock variant="investorEnquiry" id={INV_ENQUIRY_ID} />
    </PageShell>
  );
}
