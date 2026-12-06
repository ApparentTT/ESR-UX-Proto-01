/**
 * DC "Data centre capacity" map (Figma DataCentreMap — default 2272:2, Japan selected 2276:818, mob 2272:2054),
 * verbatim. Japan carries the drawn figures (50 MW, 2 buildings, Tokyo and Osaka); the other markets keep the
 * drawn "XX MW" placeholders, with placeholder building counts and their main data centre city.
 * Pins and zoom targets are longitude / latitude, placed on the artwork by projectDc (dcMapArt.ts).
 */
import type { DataCentreMapProps, DcMarket } from "@/components/sections/map/DataCentreMap";

export const DC_ENQUIRY_ID = "dc-enquiry";

const MARKETS: DcMarket[] = [
  {
    id: "japan",
    name: "Japan",
    capacity: "50 MW",
    buildings: "2",
    pin: { lon: 139.7, lat: 35.7 },
    cities: [
      { name: "Tokyo", lon: 139.7, lat: 35.7 },
      { name: "Osaka", lon: 135.5, lat: 34.7 },
    ],
    zoom: { lon: 137.2, lat: 36.6, scale: 4.6 },
  },
  {
    id: "south-korea",
    name: "South Korea",
    capacity: "XX MW",
    buildings: "X",
    pin: { lon: 127.0, lat: 37.6 },
    labelSide: "left",
    cities: [{ name: "Seoul", lon: 127.0, lat: 37.6 }],
    zoom: { lon: 127.8, lat: 36.3, scale: 8 },
  },
  {
    id: "hong-kong",
    name: "Hong Kong",
    capacity: "XX MW",
    buildings: "X",
    pin: { lon: 114.2, lat: 22.3 },
    cities: [{ name: "Hong Kong", lon: 114.17, lat: 22.32 }],
    zoom: { lon: 114.15, lat: 22.4, scale: 14 },
  },
  {
    id: "singapore",
    name: "Singapore",
    capacity: "XX MW",
    buildings: "X",
    pin: { lon: 103.8, lat: 1.35 },
    cities: [{ name: "Singapore", lon: 103.82, lat: 1.35 }],
    zoom: { lon: 103.85, lat: 1.4, scale: 14 },
  },
  {
    id: "india",
    name: "India",
    capacity: "XX MW",
    buildings: "X",
    pin: { lon: 72.9, lat: 19.1 },
    cities: [{ name: "Mumbai", lon: 72.88, lat: 19.08 }],
    zoom: { lon: 80, lat: 21.5, scale: 2.8 },
  },
  {
    id: "australia",
    name: "Australia",
    capacity: "XX MW",
    buildings: "X",
    pin: { lon: 151.2, lat: -33.9 },
    cities: [{ name: "Sydney", lon: 151.2, lat: -33.87 }],
    zoom: { lon: 136, lat: -28.5, scale: 2.3 },
  },
];

export const DC_CAPACITY_MAP: DataCentreMapProps = {
  title: "Data centre capacity",
  intro: "Powered shell capacity for data centre operators across Asia Pacific. Select a market to see what’s available.",
  stats: [
    { value: "XXX MW", label: "Total pipeline" },
    { value: "XX MW", label: "Available now" },
    { value: "6", label: "Markets" },
  ],
  markets: MARKETS,
  hint: "Select a market to zoom in",
  backLabel: "All markets",
  cardEyebrow: "DATA CENTRES",
  availableLabel: "Available",
  buildingsLabel: "Buildings available",
  enquire: { label: "Enquire about capacity", targetId: DC_ENQUIRY_ID },
  footnote: "Figures as at [date]. Locations are shown to city level only.",
  mobileDefaultOpen: "japan",
};
