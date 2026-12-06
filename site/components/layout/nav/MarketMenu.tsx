"use client";

import { useId } from "react";
import { MARKET_PANEL, NAV_MARKETS, NAV_REGIONS, type NavMarket } from "@/config/nav";
import { MarketRow } from "./parts";

/** "Currently viewing: Group (EN)", static text. */
export function CurrentMarket({ className = "", current = MARKET_PANEL.current }: { className?: string; current?: string }) {
  return (
    <p className={`text-[14px] leading-5 text-body ${className}`}>
      {MARKET_PANEL.currentLabel} <b className="font-bold">{current}</b>
    </p>
  );
}

/**
 * The market list (group and local panels): rows of market name and language links, filled column by column
 * (4 columns from the desktop nav width, 1 below), each row on a 1px line.
 */
export function MarketColumns({ labelledBy, columns, children }: { labelledBy: string; columns: 1 | 4; children: React.ReactNode[] }) {
  return (
    <ul
      aria-labelledby={labelledBy}
      className={columns === 4 ? "grid grid-flow-col grid-cols-4 gap-x-6" : "flex flex-col"}
      style={columns === 4 ? { gridTemplateRows: `repeat(${Math.ceil(children.length / 4)}, auto)` } : undefined}
    >
      {children.map((row, i) => (
        <li key={i} className="flex min-h-12 items-center border-b border-line py-2.5">
          {row}
        </li>
      ))}
    </ul>
  );
}

/** One market row's cell list (no list element), for a column of a region group. */
function RowList({ markets }: { markets: NavMarket[] }) {
  return (
    <ul className="flex flex-col">
      {markets.map((m) => (
        <li key={m.name} className="flex min-h-11 items-center border-b border-line py-2.5">
          <MarketRow name={m.marketName ?? m.name} languages={m.languages} />
        </li>
      ))}
    </ul>
  );
}

/**
 * The markets grouped under Asia, Oceania and Middle East (Group_Find your market 2276:824): four columns,
 * Asia filling the first two (five, then four), each region's name in a small label over its first column.
 */
export function RegionMarketColumns({ labelledBy }: { labelledBy: string }) {
  return (
    <div role="group" aria-labelledby={labelledBy} className="grid grid-cols-4 gap-x-8">
      {NAV_REGIONS.map((region) => {
        const markets = NAV_MARKETS.filter((m) => m.region === region);
        const cols = region === "Asia" ? [markets.slice(0, Math.ceil(markets.length / 2)), markets.slice(Math.ceil(markets.length / 2))] : [markets];
        return (
          <section key={region} aria-label={region} className={`grid gap-x-8 ${cols.length === 2 ? "col-span-2 grid-cols-2" : ""}`}>
            <h3 className="col-span-full pb-1 text-[13px] font-medium leading-5 tracking-[0.01em] text-muted">{region}</h3>
            {cols.map((c, i) => (
              <RowList key={i} markets={c} />
            ))}
          </section>
        );
      })}
    </div>
  );
}

/**
 * Desktop market selector (Figma Group_Find your market 2276:824): white full-bleed panel under the header,
 * intro and "Currently viewing" over the markets grouped by region in four columns, each with its language
 * versions as separate links.
 */
export function MarketMenu({ id, labelledBy, animate }: { id: string; labelledBy: string; animate: boolean }) {
  const titleId = useId();
  return (
    <div
      id={id}
      role="region"
      aria-labelledby={labelledBy}
      className={`sb-pad absolute inset-x-0 top-full max-h-[calc(var(--full-h)-72px)] overflow-y-auto overscroll-contain bg-white ${animate ? "anim-pop" : ""}`}
    >
      <div className="mx-auto max-w-(--page-max) px-[67px] pb-[61px] pt-[26px]">
        <div className="flex items-start justify-between gap-6">
          <div className="text-[14px] leading-5 text-body">
            <h2 id={titleId} className="font-bold">
              {MARKET_PANEL.title}
            </h2>
            <p>{MARKET_PANEL.body}</p>
          </div>
          <CurrentMarket className="text-right" />
        </div>
        <div className="mt-6">
          <RegionMarketColumns labelledBy={titleId} />
        </div>
      </div>
    </div>
  );
}
