"use client";

import { useId, useState } from "react";
import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SmartLink } from "@/components/ui/SmartLink";
import { T } from "@/components/ui/type";

/**
 * "Industries we serve" explorer (component set "Industry explorer / desktop" 1950:22515, one variant per industry,
 * e.g. Industry=Manufacturing 1950:21947; mobile set 1951:22651).
 * Surface band. Medium 40 title, muted sub, and "Select an industry to explore" on the right.
 * Desktop: a 440px list of numbered industries (number, name, customer count, arrow; the selected row is an ink
 * pill) beside a 560px-tall image panel with a dark gradient: "01 / 08", Medium 44 name, description, customers and
 * typical space figures, and a white "Read a customer story" button (inert: story pages are not wireframed).
 * Mobile: "Swipe and tap an industry", a scrolling row of pill chips, the panel, and position dots.
 */
export type Industry = {
  name: string;
  /** Customer count, e.g. "XX" */
  count: string;
  description: string;
  customers: string;
  space: string;
};

export type IndustryExplorerProps = {
  title: string;
  sub: string;
  hint: string;
  mobileHint: string;
  customersLabel: string;
  spaceLabel: string;
  cta: { label: string; href: string | null };
  industries: Industry[];
};

const pad = (n: number) => String(n).padStart(2, "0");

export function IndustryExplorer({ title, sub, hint, mobileHint, customersLabel, spaceLabel, cta, industries }: IndustryExplorerProps) {
  const [active, setActive] = useState(0);
  const uid = useId();
  const panelId = `${uid}-panel`;
  const current = industries[active];
  const total = pad(industries.length);

  return (
    <Section bg="surface" aria-labelledby={`${uid}-title`} className="py-12 md:py-16 lg:py-20">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <div className="flex flex-col gap-2 lg:gap-3">
          <h2 id={`${uid}-title`} className={T.h40m}>
            {title}
          </h2>
          <p className="text-[16px] leading-[1.45] text-muted-surface lg:text-[20px]">{sub}</p>
        </div>
        <p className="text-[14px] font-medium text-muted-surface">
          <span className="lg:hidden">{mobileHint}</span>
          <span className="hidden lg:inline">{hint}</span>
        </p>
      </div>

      <div className="mt-5 flex flex-col gap-5 lg:mt-10 lg:flex-row lg:gap-10">
        {/* Industry list: chips on mobile, rows on desktop */}
        <ul
          role="list"
          aria-label={title}
          className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] md:-mx-10 md:px-10 lg:mx-0 lg:w-[440px] lg:shrink-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {industries.map((ind, i) => {
            const on = i === active;
            return (
              <li key={ind.name} className="shrink-0">
                <button
                  type="button"
                  aria-pressed={on}
                  aria-controls={panelId}
                  onClick={() => setActive(i)}
                  className={`group flex items-center gap-4 whitespace-nowrap rounded-full border px-4 py-2.5 text-[15px] transition-colors lg:h-[58px] lg:w-full lg:rounded-control lg:border-0 lg:px-5 lg:text-[18px] ${
                    on ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-muted lg:bg-transparent lg:hover:bg-white"
                  }`}
                >
                  <span className={`hidden w-5 text-[13px] lg:inline ${on ? "text-white/70" : "text-muted"}`}>{pad(i + 1)}</span>
                  <span className="lg:flex-1 lg:text-left">{ind.name}</span>
                  <span className={`hidden text-[13px] lg:inline ${on ? "text-white/70" : "text-muted"}`}>{ind.count}</span>
                  <Icon name="arrow_forward" size={18} className={`hidden lg:inline ${on ? "text-white" : "text-[#9CA3AF] group-hover:text-ink"}`} />
                </button>
              </li>
            );
          })}
        </ul>

        {/* Detail panel */}
        <div id={panelId} aria-live="polite" className="relative flex min-h-[440px] flex-1 flex-col justify-end overflow-hidden rounded-card border border-ink/40 lg:min-h-[560px]">
          <ImagePlaceholder className="absolute inset-0" iconSize={40} />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-white/60 via-[#9CA3AF]/60 to-[#1F2937]" />
          <div className="relative flex flex-col gap-3 p-6 text-white lg:max-w-[620px] lg:gap-4 lg:p-10">
            <p className="text-[13px] text-white/80">
              {pad(active + 1)} / {total}
            </p>
            <h3 className="text-[28px] font-medium leading-[1.15] lg:text-[44px]">{current.name}</h3>
            <p className="text-[16px] leading-[1.45] text-white/85 lg:text-[18px]">{current.description}</p>
            <dl className="flex gap-6 lg:gap-10">
              <div className="flex flex-col-reverse">
                <dt className="text-[13px] text-white/80">{customersLabel}</dt>
                <dd className="text-[18px] font-medium lg:text-[20px]">{current.customers}</dd>
              </div>
              <div className="flex flex-col-reverse">
                <dt className="text-[13px] text-white/80">{spaceLabel}</dt>
                <dd className="text-[18px] font-medium lg:text-[20px]">{current.space}</dd>
              </div>
            </dl>
            <div className="pt-1">
              <SmartLink
                href={cta.href}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-btn bg-white px-5 text-[15px] font-medium text-ink hover:bg-surface"
              >
                {cta.label}
                <span className="sr-only">: {current.name}</span>
                <Icon name="arrow_forward" size={18} />
              </SmartLink>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile position dots */}
      <div aria-hidden="true" className="mt-5 flex justify-center gap-1.5 lg:hidden">
        {industries.map((ind, i) => (
          <span key={ind.name} className={`h-1.5 rounded-full ${i === active ? "w-5 bg-ink" : "w-1.5 bg-[#D1D5DB]"}`} />
        ))}
      </div>
    </Section>
  );
}
