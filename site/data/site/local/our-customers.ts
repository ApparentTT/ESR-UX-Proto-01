/**
 * /jp/our-customers: Local_OurCustomers (Figma 1289:110887, mobile 1289:110895), verbatim. The frames are drawn for
 * Australia and New Zealand: as on the other local pages, the market reads "Japan", the Featured Properties cards are
 * the Japan featured properties and the links go to the Japan pages (group pages where Japan has none).
 * Industries, stats and development capability repeat the group modules; "Our asset classes" is the Japan bento.
 */
import type { ContactCtaBandProps } from "@/components/sections/forms/ContactCtaBand";
import type { LocalPropertyCardData } from "@/components/sections/local/LocalPropertyCards";
import {
  CUSTOMERS_DEV_CAPABILITY,
  CUSTOMERS_INDUSTRIES,
  CUSTOMERS_STATS,
  CUSTOMERS_STORIES,
  CUSTOMERS_STORIES_HEADING,
  CUSTOMERS_TRUSTED,
} from "@/data/site/pages/our-customers";
import { JP, jpFeaturedProperties } from "./shared";

export const JP_CUSTOMERS_INTRO = {
  title: "Our customers",
  body: "From national distribution to cold chain to digital infrastructure, businesses across Japan run their operations out of our facilities. Here's how we help them do it.",
};

/** Industry explorer (1951:23403), stats (1937:22448) and development capability (1951:23474): as on the group page */
export const JP_CUSTOMERS_INDUSTRIES = CUSTOMERS_INDUSTRIES;
export const JP_CUSTOMERS_STATS = CUSTOMERS_STATS;
export const JP_CUSTOMERS_DEV_CAPABILITY = CUSTOMERS_DEV_CAPABILITY;

/** LogoWall 943:26688, as on the group page (no "Explore more" button) */
export const JP_CUSTOMERS_TRUSTED = CUSTOMERS_TRUSTED;

/** Group 29 (1052:40128): the same heading and cards as the group page, on a grey band */
export const JP_CUSTOMERS_STORIES_HEADING = CUSTOMERS_STORIES_HEADING;
export const JP_CUSTOMERS_STORIES = CUSTOMERS_STORIES;

/**
 * Featured Properties (1052:39992). Four "Property name" cards are drawn; the Japan featured properties stand in,
 * shown twice so the carousel has somewhere to go. "Search all prroperties" is drawn with a typo, corrected here.
 */
export const JP_CUSTOMERS_FEATURED: { title: string; link: { label: string; href: string | null }; cards: LocalPropertyCardData[] } = {
  title: "Featured Properties",
  link: { label: "Search all properties", href: JP.findProperties },
  cards: [...jpFeaturedProperties(" sqm"), ...jpFeaturedProperties(" sqm")],
};

/** ContactUs 1289:110886 (white band): the Japan site has no contact page, so it goes to the group one */
export const JP_CUSTOMERS_CONTACT_CTA: ContactCtaBandProps = {
  title: "Talk to us about your next facility",
  body: "Tell us what you need and we'll put you in touch with the right person on the local team.",
  cta: { label: "Contact us", href: "/contact" },
  bg: "white",
};
