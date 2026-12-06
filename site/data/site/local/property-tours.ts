/**
 * /jp/property-tours: Local_PropertyTours (Primary wireframes 1340:77584, mobile 1340:77585), verbatim, with the
 * clicked state and annotation beside it (1258:29656, 1258:29671, 1258:29850): clicking a pin opens a card on
 * the map and highlights the matching row; the same pin again, the close icon or the map clears both; one pin at
 * a time; past tours have no pin.
 * Sign-up opens the tour's page, /jp/property-tours/[tour] (registration flow 1993:24304 → 1991:23815 →
 * 1991:24052 → 1993:24599): tour detail with "Register for this tour", then "You’re registered" with Add to
 * calendar, and Back to all tours, where the tour reads "Registered" under a toast (?registered=<tour>).
 * The no-tours states (1911:2, 1911:47, annotation 1911:148) are /jp/property-tours?state=no-tours.
 * Pin positions are the property locations (Higashi-Ogishima 2 and Itami from the property search data).
 */
import { JP } from "./shared";
import { jpPropertyHref } from "./property-detail";

export type Tour = {
  id: string;
  date: string;
  time: string;
  name: string;
  address: string;
  past?: boolean;
  /** Map pin (upcoming tours only): label and [lat, lng] */
  pin?: { label: string; at: [number, number] };
  /** Tour page (upcoming tours): the property toured, its city, the time line and the bookable sessions */
  detail?: TourDetail;
};

export type TourSession = {
  /** Checkbox label, e.g. "Tue 18 Nov  ·  10:00 – 12:00" */
  label: string;
  /** Short form in the confirmation, e.g. "Tue 18 Nov 10:00" */
  short: string;
  /** Calendar invite start / end, local Japan time (YYYYMMDDTHHMMSS) */
  start: string;
  end: string;
};

export type TourDetail = {
  property: string;
  city: string;
  /** Time line under the title (all sessions) */
  times: string;
  closes: string;
  sessions: TourSession[];
};

export const JP_TOURS_INTRO = {
  breadcrumb: [
    { label: "Home", href: "/jp" },
    { label: "Our portfolio", href: JP.portfolio },
    { label: "Properties", href: JP.properties },
    { label: "Property tours", href: null },
  ],
  title: "Property tours",
  body: "[Overview of property tours and their benefits, to be supplied by ESR Japan. Why a visitor should come and see a facility in person before they commit.]",
};

export const JP_TOURS: Tour[] = [
  {
    id: "tour-1",
    date: "18 Nov 2026",
    time: "10:00 – 12:00",
    name: "[Event name]",
    address: "Higashi-Ogishima, Kawasaki-ku, Kawasaki, Kanagawa",
    pin: { label: "[Event]", at: [35.488, 139.752] },
    // 1991:23852 / 1991:23964: the only tour drawn in detail
    detail: {
      property: "Higashi-Ogishima Distribution Centre 2",
      city: "Kawasaki, Kanagawa",
      times: "10:00 – 12:00 or 13:30 – 15:30",
      closes: "14 Nov 2026",
      sessions: [
        { label: "Tue 18 Nov  ·  10:00 – 12:00", short: "Tue 18 Nov 10:00", start: "20261118T100000", end: "20261118T120000" },
        { label: "Tue 18 Nov  ·  13:30 – 15:30", short: "Tue 18 Nov 13:30", start: "20261118T133000", end: "20261118T153000" },
        { label: "Wed 19 Nov  ·  10:00 – 12:00", short: "Wed 19 Nov 10:00", start: "20261119T100000", end: "20261119T120000" },
      ],
    },
  },
  {
    id: "tour-2",
    date: "26 Nov 2026",
    time: "13:30 – 15:30",
    name: "[Event name]",
    address: "Sachiura, Kanazawa-ku, Yokohama, Kanagawa",
    pin: { label: "[Event]", at: [35.33, 139.635] },
    // Not drawn: the 1991:23815 layout with this tour's property, date and single session
    detail: {
      property: "Yokohama Sachiura Distribution Centre 3",
      city: "Yokohama, Kanagawa",
      times: "13:30 – 15:30",
      closes: "22 Nov 2026",
      sessions: [{ label: "Thu 26 Nov  ·  13:30 – 15:30", short: "Thu 26 Nov 13:30", start: "20261126T133000", end: "20261126T153000" }],
    },
  },
  {
    id: "tour-3",
    date: "9 Dec 2026",
    time: "10:00 – 12:00",
    name: "[Event name]",
    address: "Itami, Hyogo",
    pin: { label: "[Event]", at: [34.772, 135.425] },
    detail: {
      property: "Itami Distribution Centre",
      city: "Itami, Hyogo",
      times: "10:00 – 12:00",
      closes: "5 Dec 2026",
      sessions: [{ label: "Wed 9 Dec  ·  10:00 – 12:00", short: "Wed 9 Dec 10:00", start: "20261209T100000", end: "20261209T120000" }],
    },
  },
  { id: "tour-4", date: "14 Oct 2026", time: "10:00 – 12:00", name: "[Event name]", address: "Ukishima, Kawasaki-ku, Kawasaki, Kanagawa", past: true },
  { id: "tour-5", date: "2 Sep 2026", time: "14:00 – 16:00", name: "[Event name]", address: "Yako, Kawasaki-ku, Kawasaki, Kanagawa", past: true },
];

export const JP_TOURS_COPY = {
  upcomingTitle: "Upcoming tours",
  upcomingCount: "3 upcoming",
  mapHint: "Tap a pin to jump to that tour",
  listTitle: "All tours",
  listSub: "Listed most to least recent. Past tours stay published for reference.",
  pastLabel: "Past tours",
  pastBadge: "Past event",
  selectedBadge: "Selected on map",
  signUp: "Sign-up",
  signUpClosed: "Sign-up closed",
  /** Registered row (1993:24599) */
  registered: "Registered",
  /** Toast / Registered (1993:24600): {name} and {day} are filled in from the tour */
  registeredToast: "You’re registered for {name} on {day}. Confirmation sent to your email.",
  close: "Close",
  /** No upcoming tours (1911:2) */
  noUpcomingCount: "0 upcoming",
  emptyTitle: "No upcoming tours right now",
  emptyBody: "We're planning the next round of property tours in Japan. Leave your details and we'll let you know as soon as new dates are announced.",
  emptyNotify: "Notify me about new tours",
  emptyBrowse: { label: "Browse available properties", href: JP.propertySearch as string | null },
};

/** Where "Notify me about new tours" scrolls to: the "Hear about the next tour" form */
export const JP_TOURS_NEWSLETTER_ID = "next-tour";

export const jpTourHref = (t: Tour) => `/jp/property-tours/${t.id}`;

/** The tour page (1991:23815, mobile 1993:24863) and its confirmation (1991:24052, mobile 1993:25028), verbatim */
export const JP_TOUR_PAGE = {
  breadcrumb: [
    { label: "Home", href: "/jp" },
    { label: "Our portfolio", href: JP.portfolio },
    { label: "Properties", href: JP.properties },
    { label: "Property tours", href: "/jp/property-tours" },
  ],
  back: { label: "All tours", href: "/jp/property-tours" },
  placesLeft: "XX places left",
  registered: "Registered",
  aboutTitle: "About this tour",
  about:
    "[Short description from ESR Japan: what the facility is, who the tour is for, and what visitors will learn about the space, specification and location.]",
  agendaTitle: "Agenda",
  agenda: [
    { time: "10:00", item: "Arrival and registration at site reception" },
    { time: "10:15", item: "Welcome and facility overview" },
    { time: "10:45", item: "Guided walk-through: warehouse floor, ramps and docks" },
    { time: "11:30", item: "Q&A with the ESR leasing team" },
    { time: "12:00", item: "Close" },
  ],
  seeTitle: "What you’ll see",
  see: [
    { icon: "straighten", label: "306,000 sqm GFA" },
    { icon: "local_shipping", label: "Ramp access to every floor" },
    { icon: "bolt", label: "[Power and sustainability features]" },
    { icon: "train", label: "[Nearest station, X min]" },
  ],
  gettingThereTitle: "Getting there",
  accessNotes: "[Access notes: nearest station, shuttle or parking details, meeting point.]",
  form: {
    title: "Register for this tour",
    /** {closes} is the tour's closing date */
    sub: "Free to attend. Registration closes {closes}. XX places left.",
    visit: "Your visit",
    attendees: { label: "Number of attendees *", placeholder: "Select 1, 2, 3, 4 or 5 or more", options: ["1", "2", "3", "4", "5 or more"], missing: "Select the number of attendees" },
    sessions: { label: "Date and session *", hint: "Select all that suit you", missing: "Select at least one session" },
    details: "Your details",
    company: { label: "Company name *", placeholder: "Enter your company name", missing: "Enter your company name" },
    firstName: { label: "First name *", placeholder: "First name", missing: "Enter your first name" },
    lastName: { label: "Last name *", placeholder: "Last name", missing: "Enter your last name" },
    phone: { label: "Contact number *", placeholder: "Phone number", missing: "Enter a contact number" },
    email: { label: "Email address *", placeholder: "Work email", missing: "Enter your email address", invalid: "Enter an email address like name@company.com" },
    department: { label: "Department *", placeholder: "e.g. Logistics", missing: "Enter your department" },
    role: { label: "Role / job title", placeholder: "Optional" },
    gettingThere: "Getting there",
    transport: {
      label: "How will you be getting there? *",
      hint: "Helps us plan parking and meet you at the right gate",
      placeholder: "e.g. car (2 vehicles), train, bus",
      missing: "Tell us how you will be getting there",
    },
    comments: { label: "Other comments or questions", placeholder: "Optional" },
    consent: {
      label: "I agree to ESR contacting me about this tour and related property updates. You can unsubscribe at any time.",
      missing: "Agree to be contacted about this tour to register",
    },
    submit: "Register",
    sending: "Registering",
  },
  done: {
    title: "You’re registered",
    /** {email} is the address entered */
    body: "We’ve emailed a confirmation and calendar invite to {email}. Bring your confirmation email on the day.",
    tour: "Tour",
    sessions: "Sessions",
    attendees: "Attendees",
    gettingThere: "Getting there",
    meetingPoint: "Meeting point",
    meetingPointValue: "[Site reception, gate X]",
    addToCalendar: "Add to calendar",
    backToTours: "Back to all tours",
    viewProperty: "View the property",
  },
};

export const JP_TOURS_PROPERTIES = {
  title: "Featured properties",
  cards: [
    { region: "Kanagawa", title: "Higashi-Ogishima Distribution Centre 2", href: jpPropertyHref("Higashi-Ogishima Distribution Centre 2") },
    { region: "Kanagawa", title: "Yokohama Sachiura Distribution Centre 3", href: jpPropertyHref("Yokohama Sachiura Distribution Centre 3") },
    { region: "Hyogo", title: "Itami Distribution Centre", href: jpPropertyHref("Itami Distribution Centre") },
  ],
  cta: "View property",
  /** Fallback for a card without its own href (each card opens its property detail page) */
  href: null as string | null,
};

export const JP_TOURS_NEWSLETTER = {
  title: "Hear about the next tour",
  body: "Sign up and we will let you know when a tour is scheduled near you.",
  submitLabel: "Sign up",
};
