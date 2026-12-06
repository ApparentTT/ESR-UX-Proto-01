/**
 * /about/our-customers: Group_OurCustomers (Figma 1289:110877, mobile 1289:110885), verbatim.
 * "Industries we serve" explorer: component set 1950:22515 (one variant per industry). "Our development capability":
 * component set 1950:23106 (one variant per building type). The old Portfolio and Data centres tiles are hidden in Figma.
 */
import type { MediaCardData } from "@/components/sections/cards/MediaCard";
import type { LogoMarqueeProps } from "@/components/sections/carousels/LogoMarquee";
import type { IndustryExplorerProps } from "@/components/sections/customers/IndustryExplorer";
import type { DevelopmentCapabilityProps } from "@/components/sections/customers/DevelopmentCapability";
import type { StatItem } from "@/components/sections/stats/StatRow";
import { CAP_CONTACT_CTA } from "@/data/site/offices";

export const CUSTOMERS_INTRO = {
  title: "Our customers",
  body: "From national distribution to cold chain to digital infrastructure, businesses across Asia Pacific run their operations out of our facilities. Here's how we help them do it.",
};

const industry = (name: string, description: string, space: string) => ({ name, count: "XX", description, customers: "XX", space });

/** Industry explorer (1950:21947 … 1950:22444). "Read a customer story" is inert: story pages are not wireframed. */
export const CUSTOMERS_INDUSTRIES: IndustryExplorerProps = {
  title: "Industries we serve",
  sub: "The industries our customers work in, and how our space supports them.",
  hint: "Select an industry to explore",
  mobileHint: "Swipe and tap an industry",
  customersLabel: "Customers",
  spaceLabel: "Typical space",
  cta: { label: "Read a customer story", href: null },
  industries: [
    industry("Manufacturing", "Production space built around heavy power, high floor loads and room to scale.", "High-spec industrial, heavy power"),
    industry("Distribution", "Regional and last-mile hubs positioned on the freight routes that matter.", "Regional DCs, last-mile hubs"),
    industry("E-commerce", "Fulfilment centres designed for fast pick, pack and dispatch, even at peak.", "Fulfilment centres, multi-storey"),
    industry("Store-based retail and grocery", "Distribution networks that keep shelves stocked across our markets.", "Retail DCs, ambient and chilled"),
    industry("Food and cold chain", "Temperature-controlled facilities from chilled through to deep-frozen.", "Cold stores, chilled and frozen"),
    industry("Ports", "Port-side logistics for importers and exporters moving volume.", "Port-adjacent warehousing"),
    industry("Freight", "Cross-dock and freight terminals that keep goods moving between modes.", "Cross-dock, freight terminals"),
    industry("Other", "Specialist space for customers whose needs don't fit a standard box.", "Tailored and build-to-suit"),
  ],
};

/** Stats — customers (1937:21967; the footnote is drawn on mobile only, 1937:22575) */
export const CUSTOMERS_STATS: { stats: StatItem[]; footnote: string; label: string } = {
  label: "Our customers in numbers",
  stats: [
    { value: "US$XXbn", label: "Total AUM" },
    { value: "XX", label: "Total customers" },
    { value: "XX", label: "Countries we operate in" },
    { value: "XX", label: "Multi-country customers" },
    { value: "XX", label: "Multi-asset customers" },
  ],
  footnote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore",
};

/** Development capability (1950:22572 … 1950:23017). "View case study" is inert. */
export const CUSTOMERS_DEV_CAPABILITY: DevelopmentCapabilityProps = {
  title: "Our development capability",
  sub: "Six ways we build for customer needs, each backed by a real project.",
  hint: "Select a building type to explore",
  mobileHint: "Tap a building type to explore",
  cta: { label: "View case study", href: null },
  caption: "[Estate name, Market]",
  types: [
    { name: "Big box, single level", description: "Large-format warehouses with long, clear-span floors.", spec: "XX,000 sqm  ·  Single level  ·  XX m clearance" },
    { name: "Multi-storey ramp-up", description: "Vehicle ramps to every level, so each floor works like the ground floor.", spec: "XX,000 sqm  ·  X levels  ·  Truck access to every floor" },
    { name: "Temperature controlled", description: "Chilled and frozen space with the insulation and power to match.", spec: "-25°C to +4°C  ·  XX,000 sqm  ·  Backup power" },
    { name: "Mid box and light industrial", description: "Flexible units for growing businesses and trade.", spec: "X,000–XX,000 sqm  ·  Multi-unit estates" },
    { name: "High spec and advanced manufacturing", description: "Clean, high-power space for advanced production.", spec: "XX MVA power  ·  XX kN/sqm floors  ·  Cleanroom ready" },
    { name: "Specialist trade and port", description: "Purpose-built facilities next to ports and trade gateways.", spec: "XX km to port  ·  Bonded options  ·  24/7 access" },
  ],
};

/** LogoWall 924:21175: the "Explore more" button is removed (client feedback), so the row has no CTA */
export const CUSTOMERS_TRUSTED: LogoMarqueeProps = {
  title: "Trusted by businesses across Asia Pacific",
  count: 7,
  spacing: "trusted",
  listLabel: "Customer logos",
};

/** StoriesTitle 924:21195 + CustomerStories 924:21196: customer story pages are not wireframed, so the cards are inert */
export const CUSTOMERS_STORIES_HEADING = "Featured customer stories";
export const CUSTOMERS_STORIES: MediaCardData[] = Array.from({ length: 3 }, () => ({ title: "Customer story placeholder", href: null }));

/** ContactUs 1289:110876: the same band as Proven capability §8 */
export const CUSTOMERS_CONTACT_CTA = CAP_CONTACT_CTA;
