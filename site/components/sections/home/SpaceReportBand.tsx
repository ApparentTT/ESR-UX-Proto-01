import { useId } from "react";
import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { SmartLink } from "@/components/ui/SmartLink";
import { HIT } from "@/components/ui/type";

export type SpaceReportBandProps = {
  title: string;
  /** Downloads the Group Space Report (a separate document; null = inert in the prototype) */
  link: { label: string; href: string | null };
};

/**
 * "Space Report — Band" (R2_Group_homepage 2188:34411, mobile 2188:35098): a mid-grey strip (#B8B8B8, darker than the form above it) above the footer,
 * Medium 18 "Stay up to date on vacancies" at the left and the Bold 13 underlined "Download our space report"
 * with open_in_new at the right (78 high at 1440). 390: the link 18 under the title (121 high).
 */
export function SpaceReportBand({ title, link }: SpaceReportBandProps) {
  const id = useId();
  return (
    <Section
      aria-labelledby={id}
      className="!bg-[#B8B8B8]"
      containerClassName="flex flex-col items-start gap-4 py-7 md:flex-row md:items-center md:justify-between md:gap-8 md:py-[26px]"
    >
      <h2 id={id} className="text-[18px] font-medium leading-6 text-ink">
        {title}
      </h2>
      <SmartLink href={link.href} className={`${HIT} group inline-flex items-center gap-3 text-[13px] font-bold leading-5 text-[#393939] underline underline-offset-2`}>
        {link.label}
        <span className="sr-only"> (opens the report)</span>
        <Icon name="open_in_new" size={16} className="transition-transform group-hover:-translate-y-px group-hover:translate-x-px" />
      </SmartLink>
    </Section>
  );
}
