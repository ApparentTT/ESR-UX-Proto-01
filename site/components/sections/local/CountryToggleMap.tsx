"use client";

import { useId, useState } from "react";
import { Section } from "@/components/ui/Section";
import { PAD } from "@/components/ui/type";
import { MapStatsRow } from "@/components/sections/map/MapStatsRow";
import { MapZoomControls } from "@/components/sections/map/MapZoomControls";
import type { MapStat } from "@/components/sections/map/types";

const ZOOM = { min: 1, max: 2, step: 0.5 };

export type CountryMapView = {
  /** Toggle label, e.g. "Australia" */
  label: string;
  /** The map with its region call-outs, 1306:635, shown from 1024. Leave out to use `mobileSrc` at every size. */
  src?: string;
  /** The map alone, 342:438, shown below 1024 with the regions listed under it */
  mobileSrc: string;
  /** Region names: the call-outs (listed for screen readers) and the rows under the mobile map */
  regions: string[];
  /** Screen-reader description of each region's figures, e.g. "AUM A$X.XB, Development pipeline A$X.XB" */
  regionDetail?: string;
};

/**
 * "We span" stats and a country map with a country toggle (InteractiveMap 1110:64839 on the Australia
 * portfolio overview; mobile 1110:66504, New Zealand state 1806:23212). The drawn map is a static export:
 * from 1024 the map with the state call-outs (A$ AUM | Development pipeline), with the + / − zoom buttons;
 * below 1024 the map alone with the regions listed under it, as drawn on mobile. The toggle (white, 4px
 * radius, the selected country in slate) sits top left on the map and swaps the country. A country drawn
 * only on mobile (New Zealand) shows its mobile map and region list at every size.
 */
export function CountryToggleMap({ stats, views, title = "We span" }: { stats: MapStat[]; views: CountryMapView[]; title?: string }) {
  const uid = useId();
  const headingId = `${uid}-title`;
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(ZOOM.min);
  const view = views[index];
  const wide = Boolean(view.src);
  const scale = { transform: `scale(${zoom})` };
  const img = "select-none transition-transform duration-300 motion-reduce:transition-none";
  return (
    <Section aria-labelledby={headingId} className={PAD.block}>
      <div className="flex flex-col gap-8 md:gap-10 lg:gap-[60px]">
        <MapStatsRow title={title} stats={stats} headingId={headingId} />
        <div className="relative w-full overflow-hidden bg-[#F0F0F0] lg:aspect-[1306/635]">
          <div role="group" aria-label="Show the map for" className="absolute left-5 top-[25px] z-10 inline-flex rounded-[4px] bg-white">
            {views.map((v, i) => (
              <button
                key={v.label}
                type="button"
                aria-pressed={i === index}
                onClick={() => {
                  setIndex(i);
                  setZoom(ZOOM.min);
                }}
                className={`inline-flex h-[38px] items-center rounded-[4px] px-4 text-[16px] leading-6 transition-colors motion-reduce:transition-none ${
                  i === index ? "bg-[#6B7280] text-white" : "text-[#3E3E3E] hover:bg-surface"
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>

          {/* Below 1024 (and a mobile-only country at every size): the map alone, then the region rows */}
          <div className={`flex flex-col lg:absolute lg:inset-0 ${wide ? "lg:hidden" : ""}`}>
            <div className="relative mx-auto aspect-[342/438] w-full max-w-[420px] overflow-hidden lg:min-h-0 lg:flex-1 lg:max-w-none lg:aspect-auto">
              {/* eslint-disable-next-line @next/next/no-img-element -- a static export, no optimisation needed */}
              <img
                src={view.mobileSrc}
                alt=""
                width={342}
                height={438}
                draggable={false}
                className={`absolute inset-0 size-full object-cover lg:object-scale-down ${img}`}
                style={scale}
              />
            </div>
            <ul className="relative px-7 pb-7 lg:absolute lg:bottom-0 lg:left-0 lg:w-[340px] lg:bg-[#F0F0F0]/90 lg:pt-4">
              {view.regions.map((r) => (
                <li key={r} className="border-b border-[#CFCFCF] py-1.5 text-[14px] leading-5 text-muted">
                  {r}
                  {view.regionDetail && <span className="sr-only">: {view.regionDetail}</span>}
                </li>
              ))}
            </ul>
          </div>

          {/* From 1024: the map with the call-outs baked in */}
          {view.src && (
            <div className="absolute inset-0 hidden lg:block">
              {/* eslint-disable-next-line @next/next/no-img-element -- a static export, no optimisation needed */}
              <img src={view.src} alt="" width={1306} height={635} draggable={false} className={`size-full object-cover ${img}`} style={scale} />
              <p className="sr-only">Map of {view.label} showing the {view.regions.length} regions:</p>
              <ul className="sr-only">
                {view.regions.map((r) => (
                  <li key={r}>
                    {r}
                    {view.regionDetail && `: ${view.regionDetail}`}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Zoom from 1024 only: the mobile map is drawn without it */}
          <div className="hidden lg:block">
            <MapZoomControls
              zoom={zoom}
              min={ZOOM.min}
              max={ZOOM.max}
              onZoomIn={() => setZoom((z) => Math.min(ZOOM.max, z + ZOOM.step))}
              onZoomOut={() => setZoom((z) => Math.max(ZOOM.min, z - ZOOM.step))}
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
