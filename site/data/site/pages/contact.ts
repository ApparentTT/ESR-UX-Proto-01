/**
 * Page-only copy for /contact (Group_ContactUs 1340:84464; mobile 1340:84465) and /jp/contact
 * (Local_ContactUs 1340:84466; mobile 1340:84467), verbatim from the wireframes.
 * The group enquiry routes and the enquiry form are in data/site/offices.ts (ENQUIRY_ROUTES,
 * CONTACT_ENQUIRY_FORM). Phones, emails and "Get directions" are not wireframed: inert.
 */
import type { OfficeCardsProps } from "@/components/sections/contact/OfficeCards";
import type { EnquiryRoute } from "@/components/sections/forms/EnquiryRoutes";
import type { ContactCtaBandProps } from "@/components/sections/forms/ContactCtaBand";

/** CONTACT §1 (PageIntro display: Bold 48 H1, 19px muted sub, max 760, pb 48) */
export const CONTACT_INTRO = {
  title: "Contact us",
  body: "Tell us what you need and we will route it to the right team. Our offices across Asia Pacific are listed below.",
};

/** OfficeLocations 1273:34826: the three HQs, as drawn (placeholders) */
export const CONTACT_HQS: OfficeCardsProps = {
  title: "Office locations",
  directionsLabel: "Get directions",
  cols: 3,
  offices: ["HQ 01", "HQ 02", "HQ 03"].map((city) => ({ country: "Country", city, address: "Address", phone: "+81 3 4578 7121" })),
};

/* ------------------------------------------------------------------ /jp/contact */

/** Hero 1273:35726 */
export const JP_CONTACT_INTRO = {
  title: "Contact us",
  body: "Talk to the ESR Japan team. For group matters, including investor relations, use the group contact page.",
};

/** EnquiryRoutes 1273:35729: four routes, 2 x 2 */
export const JP_ENQUIRY_ROUTES: EnquiryRoute[] = [
  {
    icon: "warehouse",
    title: "Leasing",
    description: "Space to lease, build to suit and pre-lease enquiries in Japan.",
    link: { label: "jpn_lease@esr.com", icon: "mail", href: null },
  },
  {
    icon: "help",
    title: "General enquiry",
    description: "Anything else for the ESR Japan team.",
    link: { label: "jpn_info@esr.com", icon: "mail", href: null },
  },
  {
    icon: "campaign",
    title: "Media",
    description: "Interviews, comment and media assets.",
    link: { label: "[Local media address to be confirmed]", icon: "open_in_new", href: null },
  },
  {
    icon: "work",
    title: "Careers",
    description: "Open roles in Japan and across the group.",
    link: { label: "jobs.esr.com", icon: "open_in_new", href: null },
  },
];

/** OfficeLocations 1273:35794: the Japan offices (no country line), then the nearby group offices */
export const JP_OFFICES: OfficeCardsProps = {
  title: "Our offices in Japan",
  directionsLabel: "Get directions",
  cols: 2,
  offices: [
    { city: "Tokyo", address: "Level 13, TriSeven Roppongi, 7-7-7, Roppongi, Minato-ku, Tokyo", phone: "+81 3 4578 7121" },
    { city: "Osaka", address: "Ujiden Bldg. 6th Floor, 4-8-17, Nishitemma, Kita-ku, Osaka City, Osaka 530-0047", phone: "+81 6 4560 4960" },
    {
      country: "India",
      city: "Mumbai",
      address:
        "Parinee Crescenzo, Office No 803, 8th Floor, B wing, Plot No. C38 & 39, G Block Bandra Kurla Complex, Bandra (East), Mumbai 400051",
      phone: "+91 2 6280 0000",
    },
    { country: "South Korea", city: "Seoul", address: "35F Three IFC, 10 Gukjegeumyung-ro, Yeongdeungpo-gu, Seoul", phone: "+82 2 6331 0757" },
  ],
};

/** EnquiryForm 1273:35759: the body names Japan; the rest is the group form */
export const JP_CONTACT_FORM_BODY =
  "Pick the type of enquiry and we will send it to the right team in Japan. We aim to come back to you within two business days.";

/** GroupContactPromo 1273:35830 */
export const JP_GROUP_CONTACT: ContactCtaBandProps = {
  title: "Looking for the group team?",
  body: "Investment management relations, corporate information and offices across our other markets sit on the group contact page.",
  cta: { label: "Group contact", href: "/contact" },
};
