/**
 * Configs of the shared Figma "Form" block (inventory B18), one per journey of the Forms spec
 * (Figma Forms page 1996:47914: Journeys 01 to 11) and the copy drawn on each page's wireframe.
 * Plain module (no "use client") so server pages can read the presets.
 */
import type { PrefSignup } from "./preferenceStore";

export type FormBlockVariant =
  /** J11 General sign-up: group and local homepages */
  | "generalSignUp"
  /** Kept as an alias of generalSignUp for older usages */
  | "newsletter"
  /** J01 Stay up to date (space report), group: Our portfolio, Properties, Developments */
  | "spaceReport"
  /** J01 local variant: local Our portfolio (Mobile number, no Market) */
  | "spaceReportLocal"
  /** J02 Get available properties in your inbox: local Properties and Developments */
  | "availableProperties"
  /** J03 Hear about the next tour: Property tours (Japan) */
  | "nextTour"
  /** J05 Property enquiry on the Estate leasing page */
  | "estateEnquiry"
  /** J06 Data centre enquiry */
  | "dcEnquiry"
  /** J07 Investment enquiry, group */
  | "investorEnquiry"
  /** J07 local variant (Japan): Mobile number kept */
  | "investorEnquiryLocal"
  /** J08 Media enquiry, group (Country of interest) */
  | "mediaEnquiry"
  /** J08 local variant: no country (the market comes from the site) */
  | "mediaEnquiryLocal"
  /** J09 Careers enquiry: no marketing opt-in, CV upload */
  | "careers"
  /** Adjacent infrastructure enquiry form (wireframe 2184:23907) */
  | "adjacentEnquiry"
  /** Documentation page form (2187:29956): J05 property enquiry about the estate */
  | "documentationEnquiry";

/**
 * Field keys in drawn order. "name" is the First name + Last name row. "consent" is a sign-up's required
 * marketing agreement; "optIn" is an enquiry's optional "Keep me updated" box (its copy links the
 * Preference centre).
 */
export type FormFieldKey = "name" | "company" | "email" | "mobile" | "phone" | "country" | "market" | "message" | "cv" | "consent" | "optIn";
/** Keys that can be required ("name" expands to firstName + lastName). Required fields get a " *" label. */
export type FormRequiredKey = "firstName" | "lastName" | "company" | "email" | "mobile" | "phone" | "country" | "market" | "message" | "consent";

/** Success card copy (the journeys' "On submit" state) */
export type EnquirySuccessCopy = {
  title: string;
  body: string;
  /** Reference chip, e.g. "[XXXXXX]" (not drawn on the journeys) */
  reference?: string;
  /** Dark primary action */
  primary?: { label: string; href: string | null };
  /** Outline secondary: brings the empty form back */
  resetLabel: string;
};

const SIGNED_UP_RESET = "Sign up another email address";
const ENQUIRY_RESET = "Send another enquiry";

/** "Thanks, we've received your enquiry" + the journey's body (J05 to J09) */
const enquirySuccess = (body: string): EnquirySuccessCopy => ({
  title: "Thanks, we’ve received your enquiry",
  body,
  resetLabel: ENQUIRY_RESET,
});

/** J07 on submit */
export const INVESTOR_ENQUIRY_SUCCESS = enquirySuccess("Our capital partnerships team will contact you.");
/** J05 on submit (property detail, Estate leasing) */
export const PROPERTY_ENQUIRY_SUCCESS = enquirySuccess("The leasing team for this property will contact you within 2 business days.");
/** J10 on submit (Contact us) */
export const CONTACT_ENQUIRY_SUCCESS: EnquirySuccessCopy = {
  title: "Thanks, we’ve received your message",
  body: "The right team will reply within XX business days.",
  resetLabel: ENQUIRY_RESET,
};

/** Field error for a malformed email (drawn, 1265:33813) */
export const EMAIL_INVALID = "Enter a valid email address so we can reply";

export type FormBlockConfig = {
  title: string;
  body: string;
  fields: FormFieldKey[];
  required: FormRequiredKey[];
  /** Label of the "consent" or "optIn" checkbox */
  checkboxLabel?: string;
  submitLabel: string;
  /** Success card shown in place of the form row after the loading state */
  success: EnquirySuccessCopy;
  /**
   * What the Preference centre shows ticked after a submit (each journey's "Preference centre after"):
   * always for a sign-up, only with the box ticked for an enquiry opt-in.
   */
  prefs?: PrefSignup[];
  /** Copy column alignment at desktop: every instance is top-aligned (client feedback) */
  align: "start" | "center";
  bg: "grey" | "white";
};

/** "Select country" / "Select market" options are not drawn: the 11 markets from the map nav (portfolio.md §9). */
export const COUNTRY_OPTIONS = [
  "Greater China",
  "India",
  "Indonesia",
  "Japan",
  "Malaysia",
  "Singapore",
  "South Korea",
  "Thailand",
  "Vietnam",
  "Australia & New Zealand",
  "Saudi Arabia",
];

/** Where the "Preference centre" words in opt-in copy link to */
export const PREFERENCE_CENTRE_HREF = "/preferences";
export const PREFERENCE_CENTRE_LINK_TEXT = "Preference centre";

/** Opt-in copy on the enquiry forms (J05, J07, J08, J10, verbatim) */
export const OPT_IN_COPY = "Keep me updated with ESR news and property updates. Manage this any time in the Preference centre.";
/** Opt-in copy on the data centre enquiry (J06, verbatim) */
export const DC_OPT_IN_COPY =
  "Keep me updated with ESR data centre news and the data centre space report. Manage this any time in the Preference centre.";
/** Sign-up consent copy (verbatim per journey) */
export const SPACE_REPORT_CONSENT = "I agree to receive the monthly space report from ESR. Unsubscribe or change preferences at any time.";
export const GENERAL_CONSENT = "I agree to receive ESR news and announcements. Unsubscribe or change preferences at any time.";
export const TOUR_CONSENT = "I agree to receive tour invitations and property updates from ESR Japan.";

/** Field labels and placeholders (verbatim, including the capital M in "Enter your Message"). */
export const FORM_FIELD_COPY = {
  firstName: { label: "First name", placeholder: "Enter your first name" },
  lastName: { label: "Last name", placeholder: "Enter your last name" },
  company: { label: "Company", placeholder: "Enter your company name" },
  email: { label: "Email", placeholder: "Enter your email address" },
  mobile: { label: "Mobile number", placeholder: "Enter your mobile number" },
  phone: { label: "Phone number", placeholder: "Enter your phone number" },
  country: { label: "Country of interest", placeholder: "Select country" },
  market: { label: "Market", placeholder: "Select market" },
  message: { label: "Message", placeholder: "Enter your Message" },
  cv: { label: "CV (PDF only)", placeholder: "Upload your CV  ·  PDF, max 5MB" },
} as const;

export const MESSAGE_MAX = 250;

const NAME_EMAIL: FormRequiredKey[] = ["firstName", "lastName", "email"];

/** J11 General sign-up (LeadCapture 1989:23150) */
const GENERAL_SIGN_UP: FormBlockConfig = {
  title: "Stay up to date",
  body: "Sign up for ESR news and announcements.",
  fields: ["name", "email", "consent"],
  required: [...NAME_EMAIL, "consent"],
  checkboxLabel: GENERAL_CONSENT,
  submitLabel: "Sign up",
  success: { title: "You’re subscribed", body: "You’ll get ESR news and announcements in your inbox.", resetLabel: SIGNED_UP_RESET },
  prefs: [{ scope: "site", topic: "news" }],
  align: "start",
  bg: "grey",
};

/** Adjacent infrastructure / Documentation (2184:23907, 2187:29956): drawn with the same copy */
const ADJACENT_ENQUIRY: FormBlockConfig = {
  title: "Adjacent Infrastructure enquiry form",
  body: "Horem ipsum dolor sit amet, consectetur adipiscing elit.",
  fields: ["name", "email", "mobile", "message", "optIn"],
  required: NAME_EMAIL,
  checkboxLabel: OPT_IN_COPY,
  submitLabel: "Submit",
  success: enquirySuccess("Our team will come back to you."),
  prefs: [{ scope: "group", topic: "news" }],
  align: "start",
  bg: "grey",
};

export const FORM_PRESETS: Record<FormBlockVariant, FormBlockConfig> = {
  generalSignUp: GENERAL_SIGN_UP,
  newsletter: GENERAL_SIGN_UP,
  /** J01 group: Space report Form "Global" (494:15603); PORT 1110:57151, PROP 1110:67574, DEV 916:15765 */
  spaceReport: {
    title: "Get the monthly space report",
    body: "Available space across our markets, in your inbox.",
    fields: ["name", "email", "market", "consent"],
    required: [...NAME_EMAIL, "consent"],
    checkboxLabel: SPACE_REPORT_CONSENT,
    submitLabel: "Sign up",
    success: {
      title: "You’re subscribed",
      body: "We’ve emailed you this month’s space report. The next one arrives at the start of next month.",
      resetLabel: SIGNED_UP_RESET,
    },
    prefs: [{ scope: "group", topic: "industrialReport" }],
    align: "start",
    bg: "grey",
  },
  /** J01 local: Space report Form "local" (494:15602); local PORT 1110:63968 */
  spaceReportLocal: {
    title: "Get the monthly space report",
    body: "Available space in this market, in your inbox.",
    fields: ["name", "email", "mobile", "consent"],
    required: [...NAME_EMAIL, "consent"],
    checkboxLabel: SPACE_REPORT_CONSENT,
    submitLabel: "Sign up",
    success: {
      title: "You’re subscribed",
      body: "We’ve emailed you this month’s space report. The next one arrives at the start of next month.",
      resetLabel: SIGNED_UP_RESET,
    },
    prefs: [{ scope: "site", topic: "spaceReport" }],
    align: "start",
    bg: "grey",
  },
  /** J02: local PROP 1110:72394, local DEV 1167:9137 */
  availableProperties: {
    title: "Get available properties in your inbox",
    body: "New space in this market, as it’s listed.",
    fields: ["name", "email", "mobile", "consent"],
    required: [...NAME_EMAIL, "consent"],
    checkboxLabel: SPACE_REPORT_CONSENT,
    submitLabel: "Sign up",
    success: {
      title: "You’re subscribed",
      body: "We’ve emailed you this month’s available space. The next update arrives with next month’s report.",
      resetLabel: SIGNED_UP_RESET,
    },
    prefs: [{ scope: "site", topic: "spaceReport" }],
    align: "start",
    bg: "grey",
  },
  /** J03 (2261:983); Local_PropertyTours NewsletterSignUp 1258:29065 for the intro and Company * */
  nextTour: {
    title: "Hear about the next tour",
    body: "Sign up and we will let you know when a tour is scheduled near you.",
    fields: ["name", "company", "email", "mobile", "consent"],
    required: ["firstName", "lastName", "company", "email", "consent"],
    checkboxLabel: TOUR_CONSENT,
    submitLabel: "Sign up",
    success: { title: "You’re on the list", body: "We’ll email you when the next tour is announced.", resetLabel: SIGNED_UP_RESET },
    prefs: [{ scope: "site", topic: "industrial" }],
    align: "start",
    bg: "white",
  },
  /** J05 on Estate leasing (Form — Enquiry 2013:21849) */
  estateEnquiry: {
    title: "Make an enquiry",
    body: "Tell us what you need and our leasing team will come back to you.",
    fields: ["name", "company", "email", "phone", "message", "optIn"],
    required: NAME_EMAIL,
    checkboxLabel: OPT_IN_COPY,
    submitLabel: "Submit",
    success: PROPERTY_ENQUIRY_SUCCESS,
    prefs: [
      { scope: "local", topic: "spaceReport" },
      { scope: "local", topic: "industrial" },
      { scope: "local", topic: "news" },
    ],
    align: "start",
    bg: "grey",
  },
  /** J06; DC Form 1034:32080 */
  dcEnquiry: {
    title: "Talk to our data centre team",
    body: "Tell us what capacity you need and our data centre team will come back to you.",
    fields: ["name", "company", "email", "message", "optIn"],
    required: NAME_EMAIL,
    checkboxLabel: DC_OPT_IN_COPY,
    submitLabel: "Send enquiry",
    success: enquirySuccess("Our data centre team will be in touch."),
    prefs: [
      { scope: "group", topic: "dcReport" },
      { scope: "group", topic: "dcNews" },
    ],
    align: "start",
    bg: "grey",
  },
  /** J07 group; INV Form 1034:32561 */
  investorEnquiry: {
    title: "Enquire about investing with ESR",
    body: "Tell us what you're looking for and our capital partnerships team will come back to you.",
    fields: ["name", "company", "email", "message", "optIn"],
    required: NAME_EMAIL,
    checkboxLabel: OPT_IN_COPY,
    submitLabel: "Submit",
    success: INVESTOR_ENQUIRY_SUCCESS,
    prefs: [{ scope: "group", topic: "news" }],
    align: "start",
    bg: "grey",
  },
  /** J07 local; Local_InvestWithESR — Japan Form 1990:23802 */
  investorEnquiryLocal: {
    title: "Enquire about investing with ESR in Japan",
    body: "Tell us what you’re looking for and our Japan capital partnerships team will come back to you.",
    fields: ["name", "company", "email", "mobile", "message", "optIn"],
    required: NAME_EMAIL,
    checkboxLabel: OPT_IN_COPY,
    submitLabel: "Submit",
    success: INVESTOR_ENQUIRY_SUCCESS,
    prefs: [{ scope: "site", topic: "news" }],
    align: "start",
    bg: "grey",
  },
  /** J08 group; NEWS Form 1064:45808, news detail 1508:34743 */
  mediaEnquiry: {
    title: "Media enquiries",
    body: "For interviews, comment or assets, tell us what you need and our communications team will come back to you.",
    fields: ["name", "email", "country", "message", "optIn"],
    required: [...NAME_EMAIL, "country"],
    checkboxLabel: OPT_IN_COPY,
    submitLabel: "Submit",
    success: enquirySuccess("Our communications team will come back to you."),
    prefs: [{ scope: "group", topic: "news" }],
    align: "start",
    bg: "grey",
  },
  /** J08 local; local NEWS Form 1064:46288 */
  mediaEnquiryLocal: {
    title: "Media enquiries",
    body: "For interviews, comment or assets, tell us what you need and our communications team will come back to you.",
    fields: ["name", "email", "message", "optIn"],
    required: NAME_EMAIL,
    checkboxLabel: OPT_IN_COPY,
    submitLabel: "Submit",
    success: enquirySuccess("Our communications team will come back to you."),
    prefs: [{ scope: "site", topic: "news" }],
    align: "start",
    bg: "grey",
  },
  /** J09; PEOPLE Form 1185:19331 (white band) */
  careers: {
    title: "Careers enquiry",
    body: "Send us your questions about working at ESR. If you haven’t found an open role suited to you, share your CV with us.",
    fields: ["name", "email", "message", "cv"],
    required: NAME_EMAIL,
    submitLabel: "Submit",
    success: enquirySuccess("The ESR people team will come back to you."),
    align: "start",
    bg: "white",
  },
  adjacentEnquiry: ADJACENT_ENQUIRY,
  /** J05 fields on the planning documentation page (2276:816) */
  documentationEnquiry: {
    title: "Enquire about Westlink Industry Park",
    body: "Questions about these documents or the estate? Our Westlink leasing team will get back to you.",
    fields: ["name", "company", "email", "phone", "message", "optIn"],
    required: NAME_EMAIL,
    checkboxLabel: OPT_IN_COPY,
    submitLabel: "Enquire now",
    success: PROPERTY_ENQUIRY_SUCCESS,
    prefs: [
      { scope: "local", topic: "industrial" },
      { scope: "local", topic: "news" },
    ],
    align: "start",
    bg: "grey",
  },
};
