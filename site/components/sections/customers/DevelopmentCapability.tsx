"use client";

import { useId, useState } from "react";
import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SmartLink } from "@/components/ui/SmartLink";
import { T } from "@/components/ui/type";

/**
 * "Our development capability" (component set "Development capability / desktop" 1950:23106, one variant per building
 * type, e.g. Type=Big box, single level 1950:22572; mobile set 1951:23218).
 * Desktop: a horizontal accordion 560 tall. The open type is a wide image panel with a dark gradient ("01 / 06",
 * Medium 44 name, description, a spec pill with the straighten icon, a white "View case study" button and the
 * muted estate caption); the others are 104px grey columns with the number, a "+" and the name set vertically.
 * Types before the open one sit to its left, the rest to its right, as drawn.
 * Mobile: the open panel on top, the others as surface rows below (thumbnail, number, name, "+").
 * "View case study" is inert (case study pages are not wireframed).
 */
export type BuildingType = {
  name: string;
  description: string;
  spec: string;
};

export type DevelopmentCapabilityProps = {
  title: string;
  sub: string;
  hint: string;
  mobileHint: string;
  cta: { label: string; href: string | null };
  caption: string;
  types: BuildingType[];
};

const pad = (n: number) => String(n).padStart(2, "0");

export function DevelopmentCapability({ title, sub, hint, mobileHint, cta, caption, types }: DevelopmentCapabilityProps) {
  const [open, setOpen] = useState(0);
  const uid = useId();
  const total = pad(types.length);

  const panel = (t: BuildingType, i: number, where: "d" | "m") => (
    <div id={`${uid}-panel-${where}`} className="relative flex min-h-[380px] flex-1 flex-col overflow-hidden rounded-card lg:min-h-0">
      <ImagePlaceholder className="absolute inset-0" iconSize={40} />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-white/60 via-[#9CA3AF]/60 to-[#1F2937]" />
      <p className="relative p-6 text-[13px] font-medium text-white/80 lg:px-10 lg:pt-9">
        {pad(i + 1)} / {total}
      </p>
      <div className="relative mt-auto flex flex-col gap-3 p-6 text-white lg:gap-4 lg:p-10">
        <h3 className="text-[26px] font-medium leading-[1.15] lg:text-[44px]">{t.name}</h3>
        <p className="text-[16px] leading-[1.45] text-white/85 lg:text-[18px]">{t.description}</p>
        <p className="inline-flex w-fit items-center gap-2 rounded-full border border-white/40 bg-white/15 px-4 py-2 text-[13px] lg:text-[14px]">
          <Icon name="straighten" size={16} />
          {t.spec}
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
          <SmartLink href={cta.href} className="inline-flex min-h-[46px] items-center gap-2 rounded-btn bg-white px-5 text-[15px] font-medium text-ink hover:bg-surface">
            {cta.label}
            <span className="sr-only">: {t.name}</span>
            <Icon name="arrow_forward" size={18} />
          </SmartLink>
          <span className="hidden text-[14px] text-white/75 lg:inline">{caption}</span>
        </div>
      </div>
    </div>
  );

  return (
    <Section aria-labelledby={`${uid}-title`} className="py-12 md:py-16 lg:py-20">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <div className="flex flex-col gap-2 lg:gap-3">
          <h2 id={`${uid}-title`} className={T.h40m}>
            {title}
          </h2>
          <p className="text-[16px] leading-[1.45] text-muted lg:text-[20px]">{sub}</p>
        </div>
        <p className="text-[14px] font-medium text-muted">
          <span className="lg:hidden">{mobileHint}</span>
          <span className="hidden lg:inline">{hint}</span>
        </p>
      </div>

      {/* Desktop: horizontal accordion */}
      <div className="mt-10 hidden h-[560px] gap-3 lg:flex">
        {types.map((t, i) =>
          i === open ? (
            <div key={t.name} className="flex min-w-0 flex-1">
              {panel(t, i, "d")}
            </div>
          ) : (
            <button
              key={t.name}
              type="button"
              aria-expanded={false}
              aria-controls={`${uid}-panel-d`}
              onClick={() => setOpen(i)}
              className="group relative flex w-[104px] shrink-0 flex-col items-center overflow-hidden rounded-card border border-ink/30 bg-muted px-4 py-6 text-white transition-colors hover:bg-[#4B5563]"
            >
              <span className="self-start text-[14px] font-medium text-white/85">{pad(i + 1)}</span>
              <Icon name="add" size={22} className="mt-5" />
              <span className="mt-auto whitespace-nowrap text-[18px] font-medium [writing-mode:vertical-rl] rotate-180">{t.name}</span>
            </button>
          ),
        )}
      </div>

      {/* Mobile: open panel, then the other types as rows */}
      <div className="mt-5 flex flex-col gap-2 lg:hidden">
        {panel(types[open], open, "m")}
        <ul role="list" className="flex flex-col gap-2">
          {types.map((t, i) =>
            i === open ? null : (
              <li key={t.name}>
                <button
                  type="button"
                  aria-expanded={false}
                  aria-controls={`${uid}-panel-m`}
                  onClick={() => setOpen(i)}
                  className="flex w-full items-center gap-4 rounded-card bg-surface p-4 text-left hover:bg-line"
                >
                  <ImagePlaceholder className="size-12 shrink-0 rounded-control" iconSize={22} />
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="text-[12px] text-muted-surface">{pad(i + 1)}</span>
                    <span className="text-[16px] font-medium leading-[1.3] text-ink">{t.name}</span>
                  </span>
                  <Icon name="add" size={22} className="text-ink" />
                </button>
              </li>
            ),
          )}
        </ul>
      </div>
    </Section>
  );
}
