/**
 * Document lists and disclosure accordions, verbatim.
 * - CGOV §3 "Documents" (`about-corporate-governance.md`, B36 downloadRows): 4 + 6 + 4 rows.
 * - SGOV §7 "Policies" (`sustainability-governance.md`, B36 dottedLeader): 3 + 3 rows.
 * - SGOV §6 "Past disclosures by year" (B17 Accordion).
 * - PROP §10 / DEV §10 "Frequently asked questions" (B17 Accordion), the same placeholder content on both pages.
 * No PDFs exist in the prototype, so every document link is inert (href null).
 */
import type { DocumentListProps } from "@/components/sections/listings/DocumentList";
import type { AccordionProps } from "@/components/sections/listings/Accordion";

/** CGOV §3: "Documents". */
export const CGOV_DOCUMENTS: Omit<DocumentListProps, "variant"> = {
  title: "Documents",
  sub: "Our governance documentation, organised by type. All available as PDF.",
  format: "PDF",
  groups: [
    {
      label: "Board and committees",
      documents: [
        { name: "Board charter", href: null },
        { name: "Audit committee charter", href: null },
        { name: "Remuneration committee charter", href: null },
        { name: "Nomination committee charter", href: null },
      ],
    },
    {
      label: "Policies",
      documents: [
        { name: "Code of conduct", href: null },
        { name: "Anti-bribery and corruption policy", href: null },
        { name: "Whistleblower policy", href: null },
        { name: "Diversity and inclusion policy", href: null },
        { name: "Continuous disclosure policy", href: null },
        { name: "Securities trading policy", href: null },
      ],
    },
    {
      label: "Reporting and constitution",
      documents: [
        { name: "Corporate governance statement", href: null },
        { name: "Annual report", href: null },
        { name: "Constitution", href: null },
        { name: "Modern slavery statement", href: null },
      ],
    },
  ],
  footnote: "Documents are reviewed annually. Last updated [date].",
};

/** SGOV "Policies" (singleRows). */
export const SGOV_POLICIES: Omit<DocumentListProps, "variant"> = {
  title: "Policies",
  sub: "Our published ESG policies, available to download.",
  format: "PDF",
  /* Policies 2188:43881: only the ESG policy is shown (more may be added later) */
  groups: [{ label: "Policies", documents: [{ name: "ESG policy", href: null }] }],
};

/**
 * PROP §10 and DEV §10. "accordian" is the wireframe's spelling, kept verbatim. Item 1 open by default.
 * Client feedback: each answer runs to ~4 lines, so placeholder lorem follows the drawn first sentence.
 */
const FAQ_ANSWER =
  "This is some subtext which appears after expanding the accordian. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.";

export const PORTFOLIO_FAQ: AccordionProps = {
  title: "Frequently asked questions",
  items: [
    { label: "Label", content: FAQ_ANSWER },
    { label: "Label", content: FAQ_ANSWER },
    { label: "Label", content: FAQ_ANSWER },
  ],
  defaultOpen: 0,
};
