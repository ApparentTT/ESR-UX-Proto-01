import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageIntro } from "@/components/sections/PageIntro";
import { SplitBlock } from "@/components/sections/blocks/SplitBlock";
import { StatRow } from "@/components/sections/stats/StatRow";
import { MediaCardList } from "@/components/sections/cards/MediaCardGrid";
import { TalentDevelopment } from "@/components/sections/infocards/TalentDevelopment";
import { OpenRoles } from "@/components/sections/infocards/OpenRoles";
import { ValueCards } from "@/components/sections/infocards/ValueCards";
import { MobilityMarkets } from "@/components/sections/infocards/MobilityMarkets";
import { QuoteCarousel } from "@/components/sections/carousels/QuoteCarousel";
import { FormBlock } from "@/components/sections/forms/FormBlock";
import { Section } from "@/components/ui/Section";
import { T } from "@/components/ui/type";
import { PEOPLE_STATS } from "@/data/site/stats";
import { GROUP_PEOPLE_OPEN_ROLES, PEOPLE_BENEFIT_CARDS, PEOPLE_BENEFITS_TITLE, PEOPLE_MOBILITY, PEOPLE_PURPOSE, PEOPLE_TALENT, PEOPLE_VALUES } from "@/data/site/careers";
import { PEOPLE_EMPLOYEE_QUOTES } from "@/data/site/quoteCarousels";
import { PEOPLE_INTRO } from "@/data/site/pages/our-people";

export const metadata: Metadata = { title: "Our people | ESR — website prototype" };

/** /about/our-people (PEOPLE): OurPeople Group (1273:80363, mobile 1273:80364). Header active item: About. */
export default function OurPeoplePage() {
  return (
    <PageShell breadcrumb={[{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Our people", href: null }]}>
      <PageIntro title={PEOPLE_INTRO.title} body={PEOPLE_INTRO.body} />
      {/* "Our purpose": image left, statement right */}
      <SplitBlock imageSide="left" leftLayout="equal" title={PEOPLE_PURPOSE.title} body={PEOPLE_PURPOSE.body} />
      {/* "Our values": four value cards on the surface band */}
      <ValueCards {...PEOPLE_VALUES} />
      {/* People stats + full-width divider */}
      <StatRow variant="people" stats={PEOPLE_STATS} />
      {/* "Group benefits": six image cards */}
      <Section aria-labelledby="people-benefits" className="pb-12 pt-8 md:pb-16 lg:pb-[72px]">
        <h2 id="people-benefits" className={T.h40m}>
          {PEOPLE_BENEFITS_TITLE}
        </h2>
        <MediaCardList variant="products3" cards={PEOPLE_BENEFIT_CARDS} className="mt-6 lg:mt-8" />
      </Section>
      {/* "Talent development": 3 pillars (no button: "See all open roles" is on the module below) */}
      <TalentDevelopment {...PEOPLE_TALENT} />
      {/* "Open roles": three featured roles + "See all open roles" (Open roles page), as on the local page */}
      <OpenRoles {...GROUP_PEOPLE_OPEN_ROLES} />
      {/* Employee quote carousel */}
      <QuoteCarousel {...PEOPLE_EMPLOYEE_QUOTES} />
      {/* "Mobility and growth at ESR" + market tiles (inert, external) */}
      <MobilityMarkets {...PEOPLE_MOBILITY} />
      {/* "Careers enquiry" form */}
      <FormBlock variant="careers" id="careers-enquiry" />
    </PageShell>
  );
}
