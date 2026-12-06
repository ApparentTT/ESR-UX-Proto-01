import { Container } from "@/components/layout/Container";
import { FeaturedProperties } from "@/components/sections/cards/FeaturedProperties";
import { PropertyCard, type PropertyCardData } from "@/components/sections/cards/PropertyCard";
import { SmartLink } from "@/components/ui/SmartLink";
import { HIT, T } from "@/components/ui/type";

/**
 * "Featured cards" on R2Local_Properties (Figma 1110:72076): the SemiBold 24 heading, the group
 * FeaturedProperties bento (one large card beside 2 x 2), then "View all properties" (SemiBold 20 underlined)
 * at the right, 40 apart. 30 / 72 at 1440.
 * layout "row" (Figma 1806:22700, a market with only a few properties): three equal cards in one row (stacked
 * below 768), no "View all". Cards can carry the optional Enquire link (1806:22499).
 */
export function FeaturedPropertiesBlock({
  title,
  featured,
  cards,
  link,
  layout = "bento",
}: {
  title: string;
  featured: PropertyCardData;
  cards: PropertyCardData[];
  link?: { label: string; href: string | null };
  layout?: "bento" | "row";
}) {
  return (
    <div className="bg-white pb-12 pt-8 md:pb-16 lg:pb-[72px] lg:pt-[30px]">
      <Container>
        <h2 className={T.eyebrow24}>{title}</h2>
      </Container>
      {layout === "row" ? (
        <Container className="pt-6 lg:pt-10">
          <ul role="list" className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6 xl:gap-[30px]">
            {[featured, ...cards].map((c, i) => (
              <li key={i}>
                <PropertyCard {...c} className="min-h-[300px] md:min-h-[374px]" />
              </li>
            ))}
          </ul>
        </Container>
      ) : (
        <FeaturedProperties featured={featured} cards={cards} className="pt-6 lg:pt-10" />
      )}
      {link && (
        <Container className="mt-6 flex justify-end lg:mt-10">
          <SmartLink
            href={link.href}
            className={`${HIT} text-[18px] font-semibold tracking-[-0.02em] text-ink underline underline-offset-4 hover:decoration-2 lg:text-[20px]`}
          >
            {link.label}
          </SmartLink>
        </Container>
      )}
    </div>
  );
}
