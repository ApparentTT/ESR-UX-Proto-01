import { Section } from "@/components/ui/Section";
import type { StatItem } from "@/components/sections/stats/StatRow";

/**
 * "Stats — customers" (1937:21967, mobile 1937:22575): five figures in a row (Regular 48 value, muted 15 label) over
 * one #6B7280 rule. Mobile: stacked, a rule under each, then the footnote (drawn on mobile only).
 */
export function CustomerStats({ stats, footnote, label }: { stats: StatItem[]; footnote?: string; label: string }) {
  return (
    <Section aria-label={label} className="pb-10 pt-6 lg:pb-8 lg:pt-6">
      <ul role="list" className="flex flex-col lg:flex-row lg:justify-between lg:gap-6 lg:border-b lg:border-muted lg:pb-11">
        {stats.map((s) => (
          <li key={s.label} className="flex flex-col gap-2 border-b border-ink py-7 lg:gap-4 lg:border-0 lg:py-0">
            <span className="text-[40px] leading-[1.1] tracking-[-0.02em] text-ink lg:text-[48px]">{s.value}</span>
            <span className="text-[16px] leading-[1.45] text-muted lg:text-[15px]">{s.label}</span>
          </li>
        ))}
      </ul>
      {footnote && (
        <ol className="mt-7 list-decimal pl-[18px] text-[12px] leading-[1.5] text-muted lg:hidden">
          <li>{footnote}</li>
        </ol>
      )}
    </Section>
  );
}
