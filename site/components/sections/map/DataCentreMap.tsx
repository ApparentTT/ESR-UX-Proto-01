"use client";

import { useEffect, useId, useState, useSyncExternalStore, type CSSProperties } from "react";
import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { T } from "@/components/ui/type";
import { DC_LAND, MARKET_OUTLINES, projectDc } from "./dcMapArt";

export type DcCity = { name: string; lon: number; lat: number };

export type DcMarket = {
  /** Stable key; also picks the market outline in dcMapArt.ts */
  id: string;
  name: string;
  /** "50 MW": the list reads "{capacity} available", the pin label "{name} {capacity}" */
  capacity: string;
  /** Buildings available, e.g. "2" */
  buildings: string;
  /** Where the market's pin sits on the all-markets map */
  pin: { lon: number; lat: number };
  /** Side of the pin its label sits on (default right) */
  labelSide?: "left" | "right";
  /** City pins shown when the market is selected; the card lists their names */
  cities: DcCity[];
  /** Point the map zooms to (kept right of the card) and the zoom scale */
  zoom: { lon: number; lat: number; scale: number };
};

export type DataCentreMapProps = {
  title: string;
  intro: string;
  stats: { value: string; label: string }[];
  markets: DcMarket[];
  hint: string;
  backLabel: string;
  cardEyebrow: string;
  availableLabel: string;
  buildingsLabel: string;
  /** "Enquire about capacity": scrolls to the enquiry form on the page (no other page) */
  enquire: { label: string; targetId: string };
  footnote: string;
  /** Accordion item open on load on narrow screens (Figma mob: Japan) */
  mobileDefaultOpen?: string | null;
  id?: string;
};

/** Where the zoom point sits in the frame (fractions): right of and above the market card. */
const ANCHOR = { x: 0.62, y: 0.46 };
const GLIDE = "duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none";

/** Map transform for a selection: scale z and offset t (fractions of the frame), never showing past the artwork. */
function viewFor(market: DcMarket | undefined) {
  if (!market) return { z: 1, tx: 0, ty: 0 };
  const z = market.zoom.scale;
  const p = projectDc(market.zoom.lon, market.zoom.lat);
  const clamp = (v: number) => Math.min(0, Math.max(1 - z, v));
  return { z, tx: clamp(ANCHOR.x - z * p.x), ty: clamp(ANCHOR.y - z * p.y) };
}

/** Scrolls to the enquiry form and puts focus in its first field. */
function goToEnquiry(targetId: string) {
  const el = document.getElementById(targetId);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", `#${targetId}`);
  el.querySelector<HTMLElement>("input, textarea, select")?.focus({ preventScroll: true });
}

/** True from 1024px, where the map zooms and the card opens (below, the accordion carries the details). */
const WIDE = "(min-width: 1024px)";
function subscribeWide(cb: () => void) {
  const mq = window.matchMedia(WIDE);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const useWide = () => useSyncExternalStore(subscribeWide, () => window.matchMedia(WIDE).matches, () => false);

const cityLine = (m: DcMarket) => m.cities.map((c) => c.name).join("  ·  ");

/**
 * "Data centre capacity" (DC §3; Figma DataCentreMap — default 2272:2, "Japan selected" 2276:818, mob 2272:2054).
 * Replaces the static group pipeline map. Same look as the Our portfolio map (MapCanvas: #EFEFEF sea, light grey
 * land, black dots, the selected market filled dark), drawn from its own Asia Pacific artwork (dcMapArt.ts) so
 * Australia is in frame.
 * 1024+: 443 / 823 columns, 40 apart. Left: Bold 40 title, intro, three headline stats and the market list (53px
 *   rows). Right: the map (823:727, r12) with a pin and "{market} {MW}" label per market and the "Select a market
 *   to zoom in" hint. Selecting a market (its row or pin) zooms the map onto it (700ms glide, instant under reduced
 *   motion), fills its outline dark, swaps the market pins for its city pins, marks the row (white, radio icon)
 *   and opens the market card (eyebrow, name, close, Available / Buildings available, cities, "Enquire about
 *   capacity", which scrolls to the enquiry form). "All markets", the card's close or Escape go back.
 * Below 1024 (mob 2272:2054): head, stats in a row, the all-markets map (10px pins; the open market's pin gets a
 *   dark "{market} · {MW}" label) and an accordion of markets (Japan open as drawn) whose panels hold the card
 *   content. Tapping a pin opens its market.
 * Pins are pointer shortcuts (aria-hidden); the list buttons are the accessible controls.
 */
export function DataCentreMap({
  title,
  intro,
  stats,
  markets,
  hint,
  backLabel,
  cardEyebrow,
  availableLabel,
  buildingsLabel,
  enquire,
  footnote,
  mobileDefaultOpen = null,
  id = "dc-capacity",
}: DataCentreMapProps) {
  const uid = useId();
  const headingId = `${id}-title`;
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(mobileDefaultOpen);
  const wide = useWide();
  const selected = wide ? markets.find((m) => m.id === selectedId) : undefined;
  const { z, tx, ty } = viewFor(selected);

  // Escape returns to all markets
  useEffect(() => {
    if (!selectedId) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelectedId(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [selectedId]);

  const toggleSelected = (mid: string) => setSelectedId((cur) => (cur === mid ? null : mid));
  const at = (lon: number, lat: number): CSSProperties => {
    const p = projectDc(lon, lat);
    return { left: `${(tx + z * p.x) * 100}%`, top: `${(ty + z * p.y) * 100}%` };
  };

  return (
    <Section bg="surface" id={id} aria-labelledby={headingId} className="py-12 md:py-16 lg:py-20">
      <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[443fr_823fr] lg:items-start lg:gap-10">
        {/* Head, stats and (from 1024) the market list */}
        <div className="flex flex-col">
          <h2 id={headingId} className={T.h40b}>
            {title}
          </h2>
          <p className="mt-2 text-[15px] leading-[1.48] text-muted-surface md:text-[16px] lg:mt-3 lg:text-[18px]">{intro}</p>
          <dl className="mt-6 flex flex-wrap gap-x-5 gap-y-3 lg:mt-8 lg:gap-x-10">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse gap-0.5 lg:gap-1">
                <dt className="text-[12px] leading-[1.3] text-muted-surface lg:text-[14px]">{s.label}</dt>
                <dd className="text-[20px] font-bold leading-[1.2] text-ink lg:text-[32px]">{s.value}</dd>
              </div>
            ))}
          </dl>
          <ul role="list" aria-label="Markets" className="mt-8 hidden border-t border-line lg:block">
            {markets.map((m) => {
              const on = m.id === selectedId;
              return (
                <li key={m.id} className="border-b border-line">
                  <button
                    type="button"
                    aria-pressed={on}
                    aria-controls={`${uid}-map`}
                    onClick={() => toggleSelected(m.id)}
                    className={`flex min-h-[52px] w-full items-center gap-3 px-3 text-left transition-colors ${
                      on ? "bg-white" : "hover:bg-white/60"
                    }`}
                  >
                    <span className={`flex-1 text-[16px] leading-[1.2] text-ink ${on ? "font-semibold" : "font-medium"}`}>{m.name}</span>
                    <span className="text-[14px] leading-[1.2] text-muted-surface">{m.capacity} available</span>
                    <Icon name={on ? "radio_button_checked" : "chevron_right"} size={20} className="text-ink" />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Map: zooms on selection from 1024 */}
        <div
          id={`${uid}-map`}
          data-map-frame
          className="relative aspect-[823/727] w-full overflow-hidden rounded-card bg-[#EFEFEF]"
        >
          <div
            role="img"
            aria-label={selected ? `Map of ${selected.name}` : "Map of ESR data centre markets in Asia Pacific"}
            className={`absolute inset-0 origin-top-left transition-transform ${GLIDE}`}
            style={{ transform: `translate(${tx * 100}%, ${ty * 100}%) scale(${z})` }}
          >
            <svg viewBox="0 0 823 727" preserveAspectRatio="none" aria-hidden="true" focusable="false" className="block size-full">
              <path d={DC_LAND} fillRule="evenodd" className="fill-[#D3D6DA]" />
              {selected && MARKET_OUTLINES[selected.id] && (
                <path
                  key={selected.id}
                  d={MARKET_OUTLINES[selected.id].d}
                  fillRule="evenodd"
                  className="anim-fade fill-muted-surface [animation-duration:400ms]"
                />
              )}
              {/* Narrow screens: the open market's outline, on the unzoomed map */}
              {!selected && openId && MARKET_OUTLINES[openId] && (
                <path key={`m-${openId}`} d={MARKET_OUTLINES[openId].d} fillRule="evenodd" className="anim-fade fill-muted-surface lg:hidden" />
              )}
            </svg>
          </div>

          {/* Market pins (all markets) */}
          {markets.map((m) => {
            const open = m.id === openId;
            const left = m.labelSide === "left";
            return (
              <span
                key={m.id}
                aria-hidden="true"
                className={`absolute z-[1] transition-[left,top,opacity] ${GLIDE} ${selected ? "pointer-events-none opacity-0" : "opacity-100"}`}
                style={at(m.pin.lon, m.pin.lat)}
              >
                <span
                  onClick={() => (wide ? toggleSelected(m.id) : setOpenId(open ? null : m.id))}
                  className="absolute left-0 top-0 block size-2.5 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-black transition-transform hover:scale-125 lg:size-3.5"
                />
                {/* Desktop label: name + MW */}
                <span
                  onClick={() => toggleSelected(m.id)}
                  className={`absolute top-0 hidden -translate-y-1/2 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-white px-2.5 py-1 text-[12px] leading-[1.25] shadow-[0_1px_3px_rgba(0,0,0,0.12)] lg:inline-flex ${
                    left ? "right-4" : "left-4"
                  }`}
                >
                  <span className="font-medium text-ink">{m.name}</span>
                  <span className="text-muted">{m.capacity}</span>
                </span>
                {/* Narrow screens: the open market's label */}
                {open && (
                  <span
                    className={`anim-fade absolute top-0 -translate-y-1/2 whitespace-nowrap rounded-full bg-ink px-2 py-0.5 text-[11px] font-medium leading-[1.2] text-white lg:hidden ${
                      left ? "right-3" : "left-3"
                    }`}
                  >
                    {m.name} · {m.capacity}
                  </span>
                )}
              </span>
            );
          })}

          {/* City pins of the selected market */}
          {selected?.cities.map((c) => (
            <span key={`${selected.id}-${c.name}`} aria-hidden="true" className="anim-fade absolute z-[2]" style={at(c.lon, c.lat)}>
              <span className="absolute left-0 top-0 block size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-ink bg-white" />
              <span className="absolute right-3 top-0 -translate-y-1/2 whitespace-nowrap rounded-[4px] bg-white px-2 py-1 text-[12px] font-medium leading-[1.25] text-ink shadow-[0_1px_3px_rgba(0,0,0,0.2)]">
                {c.name}
              </span>
            </span>
          ))}

          {/* Hint (all markets) or back button (a market selected), desktop only */}
          {selected ? (
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="absolute left-5 top-5 z-[3] hidden h-[38px] items-center gap-1.5 rounded-btn bg-white pl-2.5 pr-3 text-[13px] font-medium text-ink shadow-[0_1px_3px_rgba(0,0,0,0.12)] hover:bg-surface lg:inline-flex"
            >
              <Icon name="arrow_back" size={18} />
              {backLabel}
            </button>
          ) : (
            <p className="pointer-events-none absolute bottom-5 left-5 z-[3] hidden h-[38px] items-center gap-1.5 rounded-btn bg-white pl-3 pr-3 text-[13px] font-medium text-ink shadow-[0_1px_3px_rgba(0,0,0,0.12)] lg:inline-flex">
              <Icon name="touch_app" size={18} />
              {hint}
            </p>
          )}

          {/* Market card, desktop */}
          {selected && (
            <div
              key={selected.id}
              role="region"
              aria-label={`${selected.name} data centre capacity`}
              className="anim-fade absolute bottom-5 left-5 z-[3] hidden w-[264px] flex-col rounded-card bg-white p-[21px] shadow-panel lg:flex"
            >
              <div className="flex items-start gap-2">
                <div className="flex-1">
                  <p className="text-[11px] font-medium uppercase leading-[1.2] tracking-[0.02em] text-muted">{cardEyebrow}</p>
                  <h3 className="mt-0.5 text-[24px] font-semibold leading-[1.2] text-ink">{selected.name}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  aria-label={`Close ${selected.name}`}
                  className="-mr-2 -mt-1 inline-flex size-10 items-center justify-center rounded-full text-ink hover:bg-surface"
                >
                  <Icon name="close" size={20} />
                </button>
              </div>
              <MarketDetail
                market={selected}
                availableLabel={availableLabel}
                buildingsLabel={buildingsLabel}
                enquire={enquire}
                className="mt-4"
              />
            </div>
          )}
        </div>

        {/* Accordion of markets, below 1024 */}
        <ul role="list" aria-label="Markets" className="border-t border-line lg:hidden">
          {markets.map((m) => {
            const open = m.id === openId;
            const panelId = `${uid}-${m.id}`;
            return (
              <li key={m.id} className={`border-b border-line ${open ? "bg-white" : ""}`}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenId(open ? null : m.id)}
                    className="flex min-h-[52px] w-full items-center gap-2 px-3 text-left"
                  >
                    <span className={`flex-1 text-[16px] leading-[1.2] text-ink ${open ? "font-semibold" : "font-medium"}`}>{m.name}</span>
                    <span className="text-[13px] leading-[1.2] text-muted-surface">{m.capacity}</span>
                    <Icon name={open ? "expand_less" : "expand_more"} size={20} className="text-ink" />
                  </button>
                </h3>
                {open && (
                  <div id={panelId} className="anim-fade px-3 pb-4">
                    <MarketDetail market={m} availableLabel={availableLabel} buildingsLabel={buildingsLabel} enquire={enquire} narrow />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
      <p className="mt-6 text-[12px] leading-[1.48] text-muted-surface md:text-[13px]">{footnote}</p>
    </Section>
  );
}

/** Card body: Available / Buildings available, the cities and "Enquire about capacity". */
function MarketDetail({
  market: m,
  availableLabel,
  buildingsLabel,
  enquire,
  narrow = false,
  className = "",
}: {
  market: DcMarket;
  availableLabel: string;
  buildingsLabel: string;
  enquire: DataCentreMapProps["enquire"];
  narrow?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex flex-col ${className}`}>
      <dl className="flex gap-6">
        {[
          { value: m.capacity, label: availableLabel },
          { value: m.buildings, label: buildingsLabel },
        ].map((s) => (
          <div key={s.label} className="flex flex-col-reverse gap-0.5">
            <dt className="text-[12px] leading-[1.25] text-muted-surface">{s.label}</dt>
            <dd className={`${narrow ? "text-[20px]" : "text-[22px]"} font-bold leading-[1.2] text-ink`}>{s.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 flex items-center gap-1.5 text-[14px] leading-[1.25] text-ink">
        <Icon name="location_on" size={18} />
        <span className="sr-only">Locations: </span>
        <span className="whitespace-pre-wrap">{cityLine(m)}</span>
      </p>
      <a
        href={`#${enquire.targetId}`}
        onClick={(e) => {
          e.preventDefault();
          goToEnquiry(enquire.targetId);
        }}
        className={`mt-4 inline-flex w-full items-center justify-center rounded-btn bg-ink px-4 text-[14px] font-medium text-white hover:bg-ink/90 ${
          narrow ? "h-[41px]" : "h-[37px]"
        }`}
      >
        {enquire.label}
        <span className="sr-only">: {m.name}</span>
      </a>
    </div>
  );
}
