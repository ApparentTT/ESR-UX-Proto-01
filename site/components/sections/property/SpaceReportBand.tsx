import { Container } from "@/components/layout/Container";
import { Icon } from "@/components/ui/Icon";
import { SmartLink } from "@/components/ui/SmartLink";
import { HIT } from "@/components/ui/type";

export type SpaceReportBandProps = {
  title: string;
  link: { label: string; href: string | null };
};

/**
 * "Space Report — Band" (Figma 2188:38355 on R2_Group_Properties, 2188:38372 on R2Local_Properties; mobile
 * 2188:39091): a thin mid-grey band (#B8B8B8, darker than the form above it) above the footer, Medium 18 "Stay up to date on vacancies" on the left and the
 * Bold 13 underlined "Download our space report" with open_in_new on the right (stacked at 390). The report opens
 * in a new tab outside the site, so the link is inert in the prototype.
 */
export function SpaceReportBand({ title, link }: SpaceReportBandProps) {
  return (
    <section aria-label={title} className="bg-[#B8B8B8]">
      <Container className="flex flex-col gap-3 py-7 md:flex-row md:items-center md:justify-between md:gap-6">
        <p className="text-[17px] font-medium leading-[1.3] text-ink lg:text-[18px]">{title}</p>
        <SmartLink
          href={link.href}
          className={`${HIT} group inline-flex w-fit items-center gap-3 text-[13px] font-bold leading-5 text-[#393939] underline underline-offset-2 hover:text-ink`}
        >
          {link.label}
          <Icon name="open_in_new" size={16} />
        </SmartLink>
      </Container>
    </section>
  );
}
