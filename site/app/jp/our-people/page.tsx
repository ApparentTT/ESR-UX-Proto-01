import type { Metadata } from "next";
import { LocalPageShell } from "@/components/layout/local/LocalPageShell";
import { PageIntro } from "@/components/sections/PageIntro";
import { SplitBlock } from "@/components/sections/blocks/SplitBlock";
import { StatRow } from "@/components/sections/stats/StatRow";
import { MediaCardList } from "@/components/sections/cards/MediaCardGrid";
import { TalentDevelopment } from "@/components/sections/infocards/TalentDevelopment";
import { ValueCards } from "@/components/sections/infocards/ValueCards";
import { OpenRoles } from "@/components/sections/infocards/OpenRoles";
import { QuoteCarousel } from "@/components/sections/carousels/QuoteCarousel";
import { FormBlock } from "@/components/sections/forms/FormBlock";
import { Section } from "@/components/ui/Section";
import { T } from "@/components/ui/type";
import { PEOPLE_STATS } from "@/data/site/stats";
import { PEOPLE_BENEFIT_CARDS, PEOPLE_OPEN_ROLES, PEOPLE_TALENT, PEOPLE_VALUES } from "@/data/site/careers";
import { PEOPLE_EMPLOYEE_QUOTES } from "@/data/site/quoteCarousels";
import { PEOPLE_INTRO } from "@/data/site/pages/our-people";
import { JP_PEOPLE_BENEFITS_TITLE, JP_PEOPLE_PURPOSE } from "@/data/site/local/our-people";

export const metadata: Metadata = { title: "Our people | ESR Japan — website prototype" };

/**
 * /jp/our-people: OurPeople local (1273:80361, mobile 1273:80362). Local nav: About.
 * The group sections plus "Open roles in [Market]"; no "Mobility and growth at ESR".
 */
export default function JapanOurPeoplePage() {
  return (
    <LocalPageShell breadcrumb={[{ label: "Home", href: "/jp" }, { label: "About", href: "/jp/about" }, { label: "Our people", href: null }]}>
      <PageIntro title={PEOPLE_INTRO.title} body={PEOPLE_INTRO.body} />
      <SplitBlock imageSide="left" leftLayout="equal" title={JP_PEOPLE_PURPOSE.title} body={JP_PEOPLE_PURPOSE.body} />
      <ValueCards {...PEOPLE_VALUES} />
      <StatRow variant="people" stats={PEOPLE_STATS} />
      {/* "Benefits": six image cards */}
      <Section aria-labelledby="jp-people-benefits" className="pb-12 pt-8 md:pb-16 lg:pb-[72px]">
        <h2 id="jp-people-benefits" className={T.h40m}>
          {JP_PEOPLE_BENEFITS_TITLE}
        </h2>
        <MediaCardList variant="products3" cards={PEOPLE_BENEFIT_CARDS} className="mt-6 lg:mt-8" />
      </Section>
      {/* "Talent development": 3 pillars (no button: "See all open roles" is on the module below) */}
      <TalentDevelopment {...PEOPLE_TALENT} />
      {/* "Open roles in [Market]": three featured roles + "See all open roles" (Open roles page) */}
      <OpenRoles {...PEOPLE_OPEN_ROLES} />
      <QuoteCarousel {...PEOPLE_EMPLOYEE_QUOTES} />
      {/* "Careers enquiry" form */}
      <FormBlock variant="careers" id="careers-enquiry" />
    </LocalPageShell>
  );
}
