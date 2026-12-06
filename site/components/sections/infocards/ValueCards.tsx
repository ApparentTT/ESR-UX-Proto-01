import { Section } from "@/components/ui/Section";
import { PAD } from "@/components/ui/type";

/**
 * "Our values" (Our people OurValues 1931:22093 / local 1930:22093). Surface band: Medium 40 heading, muted 18 sub,
 * then four white cards (r8, padding 24): Medium 18 title and a muted 14 description. 2-up from 768, 4-up from 1024.
 */
export function ValueCards({ title, sub, items, id = "our-values" }: { title: string; sub?: string; items: { title: string; description: string }[]; id?: string }) {
  const headingId = `${id}-heading`;
  return (
    <Section bg="surface" id={id} aria-labelledby={headingId} className={PAD.data} containerClassName="flex flex-col gap-6 md:gap-8">
      <div className="flex max-w-[760px] flex-col gap-2.5">
        <h2 id={headingId} className="text-[28px] font-medium leading-[1.2] text-ink md:text-[34px] lg:text-[40px]">
          {title}
        </h2>
        {sub && <p className="text-[16px] leading-[1.48] text-muted-surface lg:text-[18px]">{sub}</p>}
      </div>
      <ul role="list" className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {items.map((v) => (
          <li key={v.title} className="flex flex-col gap-2 rounded-control bg-white p-6">
            <h3 className="text-[18px] font-medium leading-[1.3] text-ink">{v.title}</h3>
            <p className="text-[14px] leading-[1.45] text-muted">{v.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
