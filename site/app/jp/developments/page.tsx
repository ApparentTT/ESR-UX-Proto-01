import type { Metadata } from "next";
import { LocalPageShell } from "@/components/layout/local/LocalPageShell";
import { PageIntro } from "@/components/sections/PageIntro";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { ProcessSteps } from "@/components/sections/stats/ProcessSteps";
import { OverlayCaseCards } from "@/components/sections/cards/OverlayCaseCards";
import { DEV_CASE_STUDY_CARDS } from "@/components/sections/cards/presets";
import { FeatureBand } from "@/components/sections/blocks/FeatureBand";
import { SplitBlock } from "@/components/sections/blocks/SplitBlock";
import { BentoAccordion } from "@/components/sections/carousels/BentoAccordion";
import { Accordion } from "@/components/sections/listings/Accordion";
import { FormBlock } from "@/components/sections/forms/FormBlock";
import { PropertySearchEntry } from "@/components/sections/local/PropertySearchEntry";
import { LocalKeyStats } from "@/components/sections/local/LocalKeyStats";
import { DEV_PROCESS } from "@/data/site/processSteps";
import { PORTFOLIO_FAQ } from "@/data/site/documents";
import { JP_INVEST } from "@/data/site/local/shared";
import {
  JP_DEV_CUSTOMER_STORIES,
  JP_DEV_FEATURED_HEADING,
  JP_DEV_INTRO,
  JP_DEV_SCALE,
  JP_DEV_SEARCH,
  JP_DEV_SUSTAINABILITY,
  JP_DEV_VIEW_ALL,
  JP_DEV_WHAT_WE_DEVELOP,
} from "@/data/site/local/developments";

export const metadata: Metadata = { title: "Developments | ESR Japan — website prototype" };

/** /jp/developments: Local_Developments (Primary wireframes 1273:74412, mobile 1273:87214). Local nav: Our portfolio. */
export default function JapanDevelopmentsPage() {
  return (
    <LocalPageShell breadcrumb={[{ label: "Home", href: "/jp" }, { label: "Our portfolio", href: "/jp/portfolio" }, { label: "Development", href: null }]}>
      <PageIntro title={JP_DEV_INTRO.title} body={JP_DEV_INTRO.body} pb="sm" />
      {/* "End to end, in house" (the group process steps), drawn on white here */}
      <div className="[&>section]:bg-white">
        <ProcessSteps {...DEV_PROCESS} id="jp-dev-process" />
      </div>
      {/* "Backed by group scale" */}
      <LocalKeyStats title={JP_DEV_SCALE.title} sub={JP_DEV_SCALE.sub} stats={JP_DEV_SCALE.stats} footnotes={JP_DEV_SCALE.footnotes} />
      {/* "Featured Development" (1416:99581) + case study cards + "View all case studies" */}
      <SectionHeading title={JP_DEV_FEATURED_HEADING} />
      <OverlayCaseCards cards={DEV_CASE_STUDY_CARDS} className="pb-6 pt-2 md:pt-4 lg:pb-6 lg:pt-[30px]" />
      <Section className="pb-12 md:pb-16 lg:pb-20">
        <TextLink href={JP_DEV_VIEW_ALL.href} variant="arrow" size={14}>
          {JP_DEV_VIEW_ALL.label}
        </TextLink>
      </Section>
      {/* "Find space" (1416:99490): pre-lease search entry, under the featured developments */}
      <PropertySearchEntry {...JP_DEV_SEARCH} />
      <FeatureBand controls="carousel-lg" {...JP_DEV_CUSTOMER_STORIES} />
      <FeatureBand controls="carousel-lg" bg="white" {...JP_DEV_SUSTAINABILITY} />
      <SplitBlock bg="surface" {...JP_INVEST} />
      <BentoAccordion {...JP_DEV_WHAT_WE_DEVELOP} />
      <Accordion {...PORTFOLIO_FAQ} />
      <FormBlock variant="availableProperties" />
    </LocalPageShell>
  );
}
