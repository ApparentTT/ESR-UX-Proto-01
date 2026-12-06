import { Section, type SectionBg } from "@/components/ui/Section";
import { T } from "@/components/ui/type";

export type ValueCardItem = { title: string; description: string };

/**
 * "Our values" (Adjacent infrastructure, Figma OurValues 2187:26727, mob 2187:26709): surface band, padding 80,
 * Medium 40 heading + Regular 18 muted sub (gap 10), then white cards (r12, padding 28, Medium 20 title, Regular 15
 * muted description), 4-up from 1024 (gap 20), 2-up from 768, stacked below.
 */
export function ValueCards({
  title,
  sub,
  items,
  bg = "surface",
  id = "our-values",
}: {
  title: string;
  sub?: string;
  items: ValueCardItem[];
  bg?: SectionBg;
  id?: string;
}) {
  const headingId = `${id}-heading`;
  return (
    <Section bg={bg} id={id} aria-labelledby={headingId} className="py-12 md:py-16 lg:py-20" containerClassName="flex flex-col gap-6 lg:gap-8">
      <div className="flex flex-col gap-2.5">
        <h2 id={headingId} className={T.h40m}>
          {title}
        </h2>
        {sub && <p className="text-[16px] leading-[1.45] text-muted-surface lg:text-[18px]">{sub}</p>}
      </div>
      <ul role="list" className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-4 lg:gap-5">
        {items.map((v) => (
          <li key={v.title} className="flex flex-col gap-2 rounded-card bg-white p-6 lg:min-h-[138px] lg:p-7">
            <h3 className="text-[18px] font-medium leading-[1.45] text-ink lg:text-[20px]">{v.title}</h3>
            <p className="text-[14px] leading-[1.48] text-muted lg:text-[15px]">{v.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
