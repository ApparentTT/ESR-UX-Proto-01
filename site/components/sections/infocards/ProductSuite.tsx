import { useId } from "react";
import { Section, type SectionBg } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SmartLink } from "@/components/ui/SmartLink";
import { HIT, T } from "@/components/ui/type";
import { GroupLabel } from "./GroupLabel";

export type ProductItem = {
  title: string;
  description?: string;
  /** In-page link under the description, e.g. "See our listed REITs" → the listed REITs panel */
  link?: { label: string; href: string };
};

export type ReitItem = { name: string; meta: string; href: string | null };

export type ProductSuiteProps = {
  /** One line per array item (forced break), as drawn */
  title: string | string[];
  intro?: string;
  /** "Our product suite": six numbered product types */
  products: { label: string; items: ProductItem[] };
  /** "Listed vehicles" panel: the REITs, each linking out to its own site (inert in the prototype) */
  reits: { eyebrow: string; title: string; sub: string; items: ReitItem[] };
  bg?: SectionBg;
  id?: string;
  className?: string;
};

/**
 * Investment product suite (Figma InvestmentProductSuite 1167:9960, mob 1167:10034; Japan 1990:23601).
 * White band. Head row (from 1024): Bold 40 H2 with a forced line break in a 683 column, the Regular 18 muted
 * intro beside it (max 520). Then "Our product suite" (group label) over six surface cards, 3 x 2 from 1024
 * (gap 20; 2-up at 768, stacked below): "01" Medium 13 muted, Medium 22 title, Regular 15 muted description;
 * REITs carries a "See our listed REITs ↓" link down to the panel. Then the "Listed vehicles" panel (surface,
 * r12, padding 32): eyebrow, Medium 24 title, the sub right-aligned beside it, and four white REIT tiles (logo
 * placeholder, name, "Market · Exchange", open_in_new), 4-up from 1280, 2-up from 768.
 * Product titles are h4 under the h3 group label; the panel title is an h3.
 */
export function ProductSuite({ title, intro, products, reits, bg = "white", id = "product-suite", className = "" }: ProductSuiteProps) {
  const headingId = `${id}-heading`;
  const reitsHeadingId = `${id}-reits`;
  const labelId = useId();
  const lines = Array.isArray(title) ? title : [title];
  return (
    <Section
      bg={bg}
      id={id}
      aria-labelledby={headingId}
      className={`pb-12 pt-10 md:py-12 lg:pb-8 lg:pt-8 ${className}`}
      containerClassName="flex flex-col gap-8 lg:gap-[60px]"
    >
      <div className="flex flex-col gap-3 lg:grid lg:grid-cols-[683fr_623fr] lg:items-start">
        <h2 id={headingId} className={T.h40b}>
          {lines.map((line, i) => (
            <span key={line}>
              {i > 0 && <br />}
              {line}
            </span>
          ))}
        </h2>
        {intro && <p className="max-w-[520px] text-[16px] leading-[1.48] text-muted lg:text-[18px]">{intro}</p>}
      </div>

      <div className="flex flex-col gap-4 lg:gap-5">
        <GroupLabel id={labelId} as="h3">
          {products.label}
        </GroupLabel>
        <ol role="list" aria-labelledby={labelId} className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3 lg:gap-5">
          {products.items.map((p, i) => (
            <li key={p.title} className="flex flex-col rounded-card bg-surface p-6 md:min-h-[160px] lg:min-h-[180px] lg:p-8">
              <span className="text-[13px] font-medium leading-[1.45] text-muted-surface">{String(i + 1).padStart(2, "0")}</span>
              <h4 className="mt-2 text-[20px] font-medium leading-[1.3] text-ink lg:text-[22px]">{p.title}</h4>
              {p.description && <p className="mt-2 text-[15px] leading-[1.48] text-muted-surface">{p.description}</p>}
              {p.link && (
                <a
                  href={p.link.href}
                  className={`${HIT} mt-3 inline-flex items-center gap-1 self-start text-[14px] font-bold leading-[1.45] text-ink underline underline-offset-4 hover:no-underline`}
                >
                  {p.link.label}
                  <Icon name="arrow_downward" size={16} />
                </a>
              )}
            </li>
          ))}
        </ol>
      </div>

      <section
        id={`${id}-listed-reits`}
        aria-labelledby={reitsHeadingId}
        className="scroll-mt-24 rounded-card bg-surface p-5 md:p-6 lg:p-8"
      >
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between md:gap-6">
          <div className="flex flex-col gap-1">
            <p className="text-[12px] font-bold uppercase leading-[1.2] tracking-[0.02em] text-muted-surface">{reits.eyebrow}</p>
            <h3 id={reitsHeadingId} className="text-[20px] font-medium leading-[1.3] text-ink lg:text-[24px]">
              {reits.title}
            </h3>
          </div>
          <p className="text-[14px] leading-[1.48] text-muted-surface md:text-right lg:text-[15px]">{reits.sub}</p>
        </div>
        <ul role="list" className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 xl:grid-cols-4">
          {reits.items.map((r) => (
            <li key={r.name}>
              <SmartLink
                href={r.href}
                className="flex h-full min-h-[80px] items-center gap-3.5 rounded-[10px] border border-line bg-white px-5 py-[18px] transition-colors hover:border-[#9CA3AF] hover:bg-[#F9FAFB] lg:min-h-[100px]"
              >
                <span aria-hidden="true" className="shrink-0">
                  <ImagePlaceholder className="size-10 rounded-btn" iconSize={20} />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="text-[15px] font-medium leading-[1.48] text-ink">{r.name}</span>
                  <span className="whitespace-pre-wrap text-[13px] leading-[1.48] text-muted">{r.meta}</span>
                </span>
                <Icon name="open_in_new" size={18} className="text-ink" />
                <span className="sr-only">(external site)</span>
              </SmartLink>
            </li>
          ))}
        </ul>
      </section>
    </Section>
  );
}
