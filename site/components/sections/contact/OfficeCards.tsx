import { useId } from "react";
import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { T, PAD } from "@/components/ui/type";

export type OfficeCard = {
  /** Small muted line above the city; left out for offices in the site's own market */
  country?: string;
  city: string;
  address: string;
  phone: string;
  /** tel: link; default null (inert) */
  phoneHref?: string | null;
  /** Maps link; default null (inert) */
  directionsHref?: string | null;
};

export type OfficeCardsProps = {
  title: string;
  offices: OfficeCard[];
  directionsLabel: string;
  /** Columns from 1024: 3 (group HQs) or 2 (local offices) */
  cols?: 2 | 3;
  id?: string;
};

/**
 * Office cards on the contact pages (Group_ContactUs OfficeLocations 1273:34826: "Office locations", three HQ
 * cards; Local_ContactUs 1273:35794: "Our offices in Japan", 2 x 2). Bold 36 heading, then white cards with a
 * muted border (radius 12, padding 26, 20 apart): 12px muted country, Medium 20 city, 14/1.5 muted address,
 * a rule, then the phone and "Get directions" links. 1 column at 390, 2 from 768. No region filter.
 */
export function OfficeCards({ title, offices, directionsLabel, cols = 3, id }: OfficeCardsProps) {
  const headingId = useId();
  return (
    <Section id={id} bg="white" aria-labelledby={headingId} className={PAD.data} containerClassName="flex flex-col gap-7">
      <h2 id={headingId} className={`${T.h36b} lg:leading-[1.18]`}>
        {title}
      </h2>
      <ul className={`grid items-start gap-4 md:grid-cols-2 md:gap-5 ${cols === 3 ? "lg:grid-cols-3" : ""}`}>
        {offices.map((o) => (
          <li key={`${o.city}-${o.address}`} className="flex flex-col gap-2 rounded-card border border-line bg-white p-5 md:p-[26px]">
            {o.country && <p className="text-[12px] leading-[1.5] text-muted">{o.country}</p>}
            <h3 className="text-[18px] font-medium leading-[1.5] text-ink lg:text-[20px]">{o.city}</h3>
            <address className="text-[14px] not-italic leading-[1.5] text-muted">{o.address}</address>
            <hr className="border-line" />
            <div className="flex flex-col items-start gap-2">
              <TextLink href={o.phoneHref ?? null} variant="external" icon="call" iconBefore size={14}>
                {o.phone}
              </TextLink>
              <TextLink
                href={o.directionsHref ?? null}
                variant="external"
                icon="location_on"
                iconBefore
                size={14}
                aria-label={`${directionsLabel}, ${o.city}`}
              >
                {directionsLabel}
              </TextLink>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
