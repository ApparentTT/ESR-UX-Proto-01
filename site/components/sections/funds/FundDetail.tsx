import { Section } from "@/components/ui/Section";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { T } from "@/components/ui/type";
import { ContactEnquiryForm } from "@/components/sections/forms/ContactEnquiryForm";
import { FUND_DETAIL, FUND_ENQUIRY_FORM } from "@/data/site/funds";

/**
 * Fund detail body (Figma "Fund Detail" 1289:101635 desktop, 1289:101636 mobile), shared by the group
 * (/investors/funds/[slug]) and Japan (/jp/investors/funds/[slug]) routes. Placeholder wireframe content:
 * FundOverview, KeyStats, FundAssets ("Assets in this fund", three image cards) and the investor enquiry form.
 * The "Our asset classes" module is hidden in Figma, so it is not built.
 */
export function FundDetail() {
  const d = FUND_DETAIL;
  return (
    <>
      {/* FundOverview: tags, name + mandate, image 560 x 340 (342 x 220 on mobile) */}
      <Section className="py-12 md:py-16 lg:py-[72px]" containerClassName="flex flex-col gap-7 lg:gap-10">
        <ul role="list" aria-label="Fund details" className="flex flex-wrap gap-2">
          {d.tags.map((t) => (
            <li key={t} className="rounded-full bg-surface px-3 py-[7px] text-[13px] font-medium leading-[1.48] text-muted-surface">
              {t}
            </li>
          ))}
        </ul>
        <div className="grid gap-6 lg:grid-cols-[682fr_560fr] lg:items-start lg:gap-16">
          <div className="flex flex-col gap-4">
            <h1 className="text-[32px] font-bold leading-[1.18] text-ink md:text-[38px] lg:text-[44px]">{d.name}</h1>
            <p className="text-[15px] leading-[1.48] text-muted md:text-[17px] lg:text-[18px]">{d.mandate}</p>
          </div>
          <ImagePlaceholder className="h-[220px] w-full rounded-card md:h-[300px] lg:h-[340px]" iconSize={40} />
        </div>
      </Section>

      {/* KeyStats: four figures in a row (2 x 2 at 768); label / value rows with dividers at 390 */}
      <Section bg="surface" aria-labelledby="key-stats" className="py-12 md:py-16 lg:py-[72px]" containerClassName="flex flex-col gap-5 md:gap-7">
        <h2 id="key-stats" className="text-[28px] font-bold leading-[1.18] text-ink md:text-[18px]">
          {d.statsTitle}
        </h2>
        <dl className="flex flex-col md:grid md:grid-cols-2 md:gap-y-8 lg:grid-cols-4">
          {d.stats.map((s) => (
            <div
              key={s.label}
              className="flex items-center gap-3 border-line py-4 not-last:border-b md:flex-col-reverse md:items-start md:gap-1.5 md:py-0 md:not-last:border-b-0"
            >
              <dt className="min-w-0 flex-1 text-[15px] leading-[1.48] text-muted-surface md:flex-none md:text-[14px]">{s.label}</dt>
              <dd className="whitespace-nowrap text-[24px] font-bold leading-[1.48] text-ink md:text-[40px] md:leading-[1.18]">{s.value}</dd>
            </div>
          ))}
        </dl>
        <p className="text-[12px] leading-[1.48] text-muted-surface md:text-[13px]">{d.statsNote}</p>
      </Section>

      {/* FundAssets: Medium 40 heading, three 3:2-ish image cards (stacked on mobile), bold name and "[Location] · [Asset type]" */}
      <Section aria-labelledby="fund-assets" className="py-12 md:py-16 lg:py-[72px]" containerClassName="flex flex-col gap-6 lg:gap-8">
        <h2 id="fund-assets" className={T.h40m}>
          {d.assetsTitle}
        </h2>
        <ul role="list" className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-5 lg:gap-[30px]">
          {d.assets.map((a, i) => (
            <li key={`${a.name}-${i}`} className="flex flex-col">
              <ImagePlaceholder className="aspect-[342/240] w-full rounded-control border border-[#9CA3AF] md:aspect-[415/248]" iconSize={40} />
              <h3 className="mt-4 text-[18px] font-bold leading-[1.4] text-ink lg:mt-5 lg:text-[20px]">{a.name}</h3>
              <p className="mt-1.5 text-[14px] font-medium leading-[1.45] text-ink lg:text-[16px]">{a.meta}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* InvestorEnquiryForm */}
      <ContactEnquiryForm {...FUND_ENQUIRY_FORM} id="investor-enquiry" />
    </>
  );
}
