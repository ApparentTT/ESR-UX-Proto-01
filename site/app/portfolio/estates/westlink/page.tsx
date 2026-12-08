import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { FormBlock } from "@/components/sections/forms/FormBlock";
import {
  EstateAmenities,
  EstateCommunity,
  EstateContacts,
  EstateFeature,
  EstateIntro,
  EstateLocation,
  EstateResources,
  EstateSustainability,
} from "@/components/sections/estate/EstateSections";
import { EstateBuildings, EstateGallery, EstateHero, EstateSlider, EstateStickyBar } from "@/components/sections/estate/EstateInteractive";
import { ESTATE as E, ESTATE_ENQUIRY_ID, ESTATE_SPACE_ID } from "@/data/site/pages/estate-westlink";
import { contactsVariant } from "@/config/prototype";

export const metadata: Metadata = { title: "Westlink Industry Park | ESR — website prototype" };

/**
 * /portfolio/estates/westlink: "Estate leasing — Westlink Industry Park (AU)" (Figma 2276:817; mobile 2011:21535).
 * The editorial estate page for a flagship estate, separate from the property detail (leasing) page. The frame is
 * drawn with an Australia & NZ local header; the prototype has no Australian local site, so it uses the group shell
 * (header active item: Our portfolio). Resources links to the estate's planning documentation page.
 * Prototype options for the leasing contacts: ?contacts=nophoto (no headshots), ?contacts=team (team contact only).
 */
type Props = { searchParams: Promise<{ contacts?: string }> };

export default async function WestlinkEstatePage({ searchParams }: Props) {
  const { contacts } = await searchParams;
  const space = `#${ESTATE_SPACE_ID}`;
  return (
    <PageShell>
      <EstateHero crumbs={E.breadcrumb} copy={E.hero} spaceId={ESTATE_SPACE_ID} enquiryId={ESTATE_ENQUIRY_ID} />
      <EstateIntro copy={E.intro} href={space} />
      <EstateGallery copy={E.gallery} />
      <EstateLocation copy={E.location} />
      <EstateBuildings id={ESTATE_SPACE_ID} copy={E.space} />
      <EstateAmenities copy={E.amenities} />
      <EstateSustainability copy={E.sustainability} />
      <EstateFeature copy={E.feature} href={space} />
      <EstateSlider copy={E.slider} />
      <EstateCommunity copy={E.community} />
      <EstateResources copy={E.resources} />
      <EstateContacts copy={E.contacts} variant={contactsVariant(contacts)} enquiryId={ESTATE_ENQUIRY_ID} />
      {/* "Form — Enquiry" (2013:21849) */}
      <FormBlock variant="estateEnquiry" id={ESTATE_ENQUIRY_ID} />
      <EstateStickyBar copy={E.sticky} spaceId={ESTATE_SPACE_ID} enquiryId={ESTATE_ENQUIRY_ID} />
    </PageShell>
  );
}
