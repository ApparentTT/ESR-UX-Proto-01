import type { Metadata } from "next";
import { LocalPageShell } from "@/components/layout/local/LocalPageShell";
import { PageIntro } from "@/components/sections/PageIntro";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { FullWidthImage } from "@/components/sections/blocks/FullWidthImage";
import { TrackRecord } from "@/components/sections/stats/TrackRecord";
import { ProductSuite } from "@/components/sections/infocards/ProductSuite";
import { FundCards } from "@/components/sections/infocards/FundCards";
import { LogoMarquee } from "@/components/sections/carousels/LogoMarquee";
import { NewsCardRow } from "@/components/sections/cards/NewsCardRow";
import { FormBlock } from "@/components/sections/forms/FormBlock";
import { JP_TRACK_RECORD } from "@/data/site/trackRecord";
import { JP_PRODUCT_SUITE } from "@/data/site/productSuite";
import { JP_FLAGSHIP_FUNDS } from "@/data/site/flagshipFunds";
import { INV_INVESTORS } from "@/data/site/logoMarquees";
import { JP_INV_FORM, JP_INV_INTRO, JP_INV_LATEST, JP_INV_LATEST_HEADING } from "@/data/site/local/investors";

export const metadata: Metadata = { title: "Invest with ESR in Japan | ESR Japan — website prototype" };

/**
 * /jp/investors: Local_InvestWithESR — Japan (1990:23480, mob 1990:23845). The group Investment management page,
 * localised: Japan track record, the product suite, the Japan funds (each opens /jp/investors/funds/[slug]) and
 * Japan news. Local nav: Investment management.
 */
export default function JapanInvestorsPage() {
  return (
    <LocalPageShell>
      {/* Hero */}
      <PageIntro title={JP_INV_INTRO.title} body={JP_INV_INTRO.body} />
      {/* "Strategy" image (the hidden text column is not built) */}
      <FullWidthImage />
      {/* "Our track record in Japan" */}
      <TrackRecord {...JP_TRACK_RECORD} />
      {/* "Investment product suite" + listed REITs */}
      <ProductSuite {...JP_PRODUCT_SUITE} />
      {/* "Our funds in Japan" */}
      <FundCards {...JP_FLAGSHIP_FUNDS} />
      {/* "Our investors" logo strip */}
      <LogoMarquee {...INV_INVESTORS} />
      {/* "The latest from ESR Japan" */}
      <SectionHeading {...JP_INV_LATEST_HEADING} />
      <NewsCardRow cards={JP_INV_LATEST} />
      {/* Enquiry form (investor preset with the Japan copy) */}
      <FormBlock variant="investorEnquiry" title={JP_INV_FORM.title} body={JP_INV_FORM.body} />
    </LocalPageShell>
  );
}
