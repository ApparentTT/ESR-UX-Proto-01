import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocalPageShell } from "@/components/layout/local/LocalPageShell";
import { ContactEnquiryForm } from "@/components/sections/forms/ContactEnquiryForm";
import { PropertyMedia } from "@/components/sections/property/PropertyMedia";
import { ShareMenu } from "@/components/sections/property/ShareMenu";
import { DownloadsDropdown } from "@/components/sections/property/Downloads";
import { SavePdfButton } from "@/components/sections/property/SavePdfButton";
import { EnquireButton } from "@/components/sections/property/EnquireButton";
import { AvailableSpace } from "@/components/sections/property/AvailableSpace";
import { LocationMap } from "@/components/sections/property/LocationMap";
import { RelatedProperties } from "@/components/sections/property/RelatedProperties";
import { StickyEnquire } from "@/components/sections/property/StickyEnquire";
import { ENQUIRY_ID } from "@/components/sections/property/enquire";
import {
  EnquiryContacts,
  FeaturesAndAmenities,
  GUTTER,
  KeyDistances,
  MarketChips,
  PropertyIntro,
} from "@/components/sections/property/PropertyBlocks";
import {
  JP_PROPERTIES,
  JP_PROPERTY_DETAIL as D,
  jpPropertyBySlug,
  propertyAbout,
  propertyTags,
  relatedProperties,
} from "@/data/site/local/property-detail";
import { contactsVariant } from "@/config/prototype";

type Params = { params: Promise<{ slug: string }> };
type Props = Params & { searchParams: Promise<{ contacts?: string }> };

/**
 * One page per Japan property in data/site/local/property-detail.ts; any other slug is a 404. Reading the
 * ?contacts= option renders the page on request rather than at build time.
 */
export const dynamicParams = false;
export function generateStaticParams() {
  return JP_PROPERTIES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = jpPropertyBySlug(slug);
  return { title: `${p?.name ?? "Property"} | ESR Japan — website prototype` };
}

/**
 * /jp/properties/[slug]: Japan property detail, Figma "Property detail " 1273:90948 (1440) and "Property detail  mob"
 * 1273:90949 (390), with the photo gallery (grid 1507:59463 / 1507:59568, lightbox 1507:59500 / 1507:59592) and the
 * drawn states: sticky bar 1507:60324 / 1674:85020, Downloads sheet 1674:85506, Downloads dropdown 1507:59421, Share
 * open 1706:12485 / 1706:13570 and WeChat QR 1706:13040 / 1706:14111 (LINE and WeChat on mobile only). The drawn
 * page is Higashi-Ogishima Distribution Centre 2; the others share its wireframe content with their own name,
 * address and TBC figures. Local Japan shell; local nav active item: Our portfolio. Save as PDF prints (see the
 * "Print" block in app/globals.css); data-print="hide" marks what the printout leaves out.
 * Prototype options for the contacts beside the enquiry form: ?contacts=nophoto (no headshots), ?contacts=team
 * (team contact only, with Enquire).
 */
export default async function JapanPropertyDetailPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { contacts } = await searchParams;
  const p = jpPropertyBySlug(slug);
  if (!p) notFound();
  const shareText = `${p.name}, ${p.address}`;

  return (
    <LocalPageShell>
      <PropertyIntro
        crumbs={[...D.breadcrumb, { label: p.name, href: null }]}
        tags={propertyTags(p)}
        name={p.name}
        address={p.address}
        actions={
          <div data-print="hide" className="flex shrink-0 flex-wrap gap-2 self-start md:self-auto">
            <ShareMenu
              title={`${p.name} | ESR Japan`}
              text={shareText}
              copy={D.share}
              channels={D.shareChannels}
              panelClassName="left-0 md:left-auto md:right-0"
            />
            <SavePdfButton label={D.savePdf} />
          </div>
        }
      />

      <PropertyMedia gallery={D.gallery} name={p.name} links={D.mediaLinks} />

      {/* "Overview" (1507:52125): About, the key distances under it, then Enquire now and the Downloads dropdown. 390
          (1507:59016 / 1507:58999): the CTAs come before the distances. */}
      <section aria-labelledby="property-about" className={`${GUTTER} pb-14 pt-4 md:pb-16 md:pt-2 lg:pb-[72px]`}>
        <div data-print="stack" className="flex flex-col gap-5 lg:gap-3">
          <h2 id="property-about" className="text-[28px] font-bold leading-[1.18] text-ink md:text-[30px] lg:text-[32px] lg:leading-[1.15]">
            {D.aboutTitle}
          </h2>
          <p className="text-[15px] leading-[1.5] text-muted lg:text-[17px]">{propertyAbout(p)}</p>
          <div className="order-4 md:order-none">
            <KeyDistances stats={D.distances} />
          </div>
          <div data-print="hide" className="order-3 flex flex-col gap-3 md:order-none md:flex-row md:items-start lg:pt-2">
            <EnquireButton label={D.enquireNow} />
            <DownloadsDropdown label={D.downloads.label} menu={D.downloads.menu} property={p.name} />
          </div>
        </div>
      </section>

      {/* 390 (1273:90949): Available space comes before Features and amenities */}
      <div className="flex flex-col">
        <div className="max-md:order-2">
          <FeaturesAndAmenities copy={D.features} />
        </div>
        <div className="max-md:order-1">
          <AvailableSpace copy={D.space} property={p.name} />
        </div>
      </div>
      <StickyEnquire
        name={p.name}
        shareText={shareText}
        copy={{ cta: D.sticky.cta, savePdf: D.savePdf, downloads: D.downloads, share: D.share, shareChannels: D.shareChannels }}
      />
      <LocationMap map={D.map} name={p.name} />

      <div data-print="hide">
        <ContactEnquiryForm
          id={ENQUIRY_ID}
          title={D.enquiry.title}
          body={D.enquiry.body}
          phone
          optIn={D.enquiry.optIn}
          prefs={D.enquiry.prefs}
          submitLabel={D.enquiry.submitLabel}
          success={D.enquiry.success}
          aside={<EnquiryContacts contacts={D.enquiry.contacts} team={D.enquiry.team} variant={contactsVariant(contacts)} />}
          padClassName="py-14 lg:py-[72px]"
          gutterClassName={GUTTER}
        />
      </div>

      <RelatedProperties title={D.relatedTitle} cards={relatedProperties(p)} />
      <MarketChips title={D.marketsTitle} markets={D.markets} />
    </LocalPageShell>
  );
}
