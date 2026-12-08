# ESR group website — wireframe prototype

Clickable greyscale prototype of the ESR group website, built from the Figma key and primary wireframes and the designer's user flow, for client review. It includes the property search prototype under Our portfolio (since the final presentation: no Save search or Sort; an "Export all properties" PDF button sits beside Filters).

Content and imagery are placeholder, figures are indicative and the map is simulated. Copy is taken word for word from the wireframes, including lorem ipsum and `[bracketed placeholders]`.

This app lives in `site/`. The repository root holds the original property search prototype, which is locked and deployed separately.

## Pages

| Section | Page | URL |
| --- | --- | --- |
| Home | Homepage | `/` |
| Our portfolio | Portfolio overview | `/portfolio` |
| | Properties | `/portfolio/properties` |
| | Property search | `/properties`, `/properties/search` |
| | Developments | `/portfolio/developments` |
| | Data centres | `/portfolio/data-centres` |
| | Data centre leadership | `/portfolio/data-centres/leadership` |
| | Adjacent infrastructure | `/portfolio/adjacent-infrastructure` |
| | Estate page (Westlink Industry Park) | `/portfolio/estates/westlink` (`?contacts=nophoto` leasing contacts without photos, `?contacts=team` team contact only) |
| | Planning documentation | `/portfolio/estates/westlink/documentation` |
| Investment management | Invest with ESR (flagship funds: six product types in a carousel) | `/investors` |
| Sustainability | Sustainability overview | `/sustainability` |
| | Governance and management | `/sustainability/governance` |
| | Sustainability case studies | `/sustainability/case-studies` |
| News and insights | News and insights | `/news` |
| | Article detail (same template for every article) | `/news/<article>` |
| | News search results | `/news/search` (`?q=`, `?type=press-release\|thought-leadership\|case-study`, `?market=`, `?topic=`) |
| About | About us | `/about` |
| | Our leadership | `/about/leadership` |
| | Proven capability | `/about/proven-capability` |
| | Corporate governance | `/about/corporate-governance` |
| | Our people | `/about/our-people` |
| | Open roles (market from location; change country or search all countries; 5 or fewer results show as one flat list) | `/about/our-people/open-roles` (`?country=au` opens on Australia's four roles) |
| | Our customers | `/about/our-customers` |
| | Stay up to date on vacancies (job alerts sign-up) | `/about/careers/job-alerts` |
| Contact | Contact us | `/contact` |
| | Preference centre | `/preferences` (`?market=japan` for the Japan view) |
| Search | Site search results | `/search?q=` |
| Funds | Fund detail (placeholder, same content for every fund) | `/investors/funds/core-funds`, `development-funds`, `value-add-funds` |

### Japan local market site

Every market's English link in **Find your market** (and the homepage market cards) goes to the Japan local site for now, so the client can compare the group and local templates; the other language versions (简体中文, 日本語, 한국어, العربية), like the group language switcher's three non-English options, show the not-part-of-the-prototype notice. It has its own local navigation and footer.

| Page | URL |
| --- | --- |
| Local homepage | `/jp` |
| Local homepage for markets with fewer than 10 properties (template, drawn as Greater China) | `/jp/small-market` |
| Portfolio overview | `/jp/portfolio` |
| Portfolio overview, Australia template (Australia / New Zealand toggle) | `/jp/portfolio/australia` |
| Invest with ESR in Japan | `/jp/investors` |
| Fund detail | `/jp/investors/funds/<fund>` |
| Sustainability (group programs with their status in Japan; the "X of 10 completed" bar shows from 6 completed) | `/jp/sustainability` |
| Contact us | `/jp/contact` |
| Properties | `/jp/properties` |
| Developments | `/jp/developments` |
| Proven capability | `/jp/proven-capability` |
| News and insights | `/jp/news` |
| Article detail (press-release or media layout by type) | `/jp/news/<article>` |
| About | `/jp/about` |
| Property detail (same content for every property) | `/jp/properties/<property>` (`?contacts=nophoto` contacts without photos, `?contacts=team` team contact only) |
| Our leadership | `/jp/leadership` |
| Our people | `/jp/our-people` |
| Open roles | `/jp/our-people/open-roles` |
| Our customers | `/jp/our-customers` |
| Property tours | `/jp/property-tours` (`?state=no-tours` no upcoming tours; `?registered=tour-1`, back from registering, shows the normal list) |
| Tour detail and registration (HubSpot pages: logo-only header, no breadcrumb) | `/jp/property-tours/tour-1` (also `tour-2`, `tour-3`) |

Use the **Prototype** badge (bottom right) to jump to any page, or to any state of the property search. On pages with wireframe notes for the design stage, the badge shows a dot and the panel opens with **Design notes for this page** (`data/site/designNotes.ts`, keyed by pathname).

## How it behaves

- Links to pages that are not wireframed yet (case study details, social links, article videos, PDFs and downloads) are inert. Clicking one shows a short "This page is not part of the prototype" notice.
- Filters on news and case studies work over the sample records. Forms validate required fields and show a confirmation without sending anything.
- The header menus open on click (Enter or Space) and close on Escape, the overlay, or another menu. While one is open, resting the pointer on another section switches to it.
- The Japan property detail page has Share (copy link, email, LinkedIn, X, LINE, and WeChat with a QR code placeholder panel; news articles share the same menu) and Save as PDF (opens the print dialog; the print styles at the end of `app/globals.css` give a clean single-column printout), Enquire now with the Estate brochure, Building brochure and Building floor plan downloads stepped out beside it (placeholders), a photo gallery ("Show all photos" opens the grid with category filters; any photo opens the lightbox, with arrow keys, swipe and thumbnails), working unit filters, and an enquiry form that unit links pre-fill. Once Enquire now scrolls away, a sticky bar with the same actions stays to the bottom of the page (top of the window from 768px; a bottom bar on mobile, where Downloads opens a small sheet with the three files).
- Our customers has an industry explorer and a development capability accordion.
- Forms follow the Forms spec journeys (fields, required marks, opt-in copy, on-submit state). "Preference centre" in opt-in copy opens `/preferences`; a sign-up, or an enquiry with its opt-in ticked, shows up ticked there. Preferences are kept in this browser only.
- Data centres: the capacity map is interactive. Pick a market in the list or a pin to zoom in; "Enquire about capacity" jumps to the enquiry form; "All markets" or Escape zooms out. On mobile the markets are an accordion.
- Property tours: Sign-up opens the tour page; registering shows the confirmation (with a working "Add to calendar" .ics). The tour pages stand in for HubSpot pages (logo-only header, no breadcrumb), so the list never shows a "Registered" state: the ESR site can't know someone registered.
- Japan Properties card states: `?cards=enquire` (Enquire on every card), `?cards=row` (a market with few properties).
- Leasing contacts (estate page and Japan property detail): `?contacts=nophoto` (the same people without headshots), `?contacts=team` (one leasing team contact with an Enquire button to the enquiry form). Reading the option renders these pages on request.
- Invest with ESR: "Flagship funds by product type" is a carousel of the six product types (3 visible on desktop); fund names link to the placeholder fund detail page where one exists, and Enquire scrolls to the investor enquiry form.
- Our people (group and Japan): the Open roles module under Talent development carries the page's one "See all open roles". The About menu's Our people block and the footer link to Open roles.
- Breadcrumbs follow the wireframes on every page that draws them.
- The header search covers the whole site (group and Japan pages, news, case studies, leaders, documents, funds): typing shows the top matches, and Enter opens the full results page at `/search`. `/news/search` stays as the news-only search.

## Large screens

Up to 1440px wide the layout is exactly as designed. From 1440 to 1920px the whole page scales up in proportion (CSS zoom, up to 1.33×), so a 1920 screen shows the 1440 design. Wider than that, the scale holds and the content area widens from 1440 to 1920 page pixels. The script in `app/layout.tsx` sets `--ui-zoom` and `--page-max` before first paint. Use `var(--full-h)` / `var(--full-w)` instead of `100dvh` / `100vw`, and `pageScale()` (`lib/pageScale.ts`) when mixing pointer or `getBoundingClientRect()` values with layout sizes or element scroll offsets.

## Editing

- **Design notes** (Prototype panel): `data/site/designNotes.ts`.
- **Navigation:** `config/nav.ts` holds the header menus, mobile menu and market list (`components/layout/nav/` renders them). Set a link's `href` to `null` to make it inert.
- **Page list** (Prototype badge, header search): `config/site.ts`.
- **Page copy:** `data/site/*.ts` (shared sets such as leaders, news, offices, funds) and `data/site/pages/*.ts` (page-specific copy).
- **Sections:** `components/sections/<family>/`. Pages in `app/<route>/page.tsx` assemble them.
- **Design tokens:** `app/globals.css`. Type scale: `components/ui/type.ts`.
- **Property search:** `components/search`, `components/firstvisit`, `lib` and `data/properties.ts`, as in the original prototype.

## Run locally

```bash
cd site
npm install
npm run dev   # http://localhost:3000
```

## Deploy on Vercel

Import the repository as a new Vercel project and set **Root Directory** to `site`. The framework preset (Next.js) and build settings are detected automatically. This gives the full-site prototype its own URL, separate from the locked search prototype at the repository root.
