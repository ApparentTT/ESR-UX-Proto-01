import { Section, type SectionBg } from "@/components/ui/Section";
import { T } from "@/components/ui/type";

/**
 * "Intro — 50/50" (Adjacent infrastructure "Fund mandate", Figma 2187:26831, mob 2187:26824): a Medium 32 heading in
 * the left half and Regular 18 muted paragraphs in the right half (two equal columns, 30 apart), padding 72.
 * Stacks below 1024 (heading over text, 16px gap).
 */
export function SplitText({
  title,
  paragraphs,
  bg = "white",
  id,
}: {
  title: string;
  paragraphs: string[];
  bg?: SectionBg;
  id?: string;
}) {
  const headingId = `${id ?? "split-text"}-heading`;
  return (
    <Section bg={bg} id={id} aria-labelledby={headingId} className="py-12 md:py-16 lg:py-[72px]">
      <div className="flex flex-col gap-4 lg:grid lg:grid-cols-2 lg:gap-[30px]">
        <h2 id={headingId} className={T.h32r.replace("font-normal", "font-medium")}>
          {title}
        </h2>
        <div className="flex flex-col gap-5 lg:gap-6">
          {paragraphs.map((p, i) => (
            <p key={i} className="text-[16px] leading-[1.45] text-muted lg:text-[18px]">
              {p}
            </p>
          ))}
        </div>
      </div>
    </Section>
  );
}
