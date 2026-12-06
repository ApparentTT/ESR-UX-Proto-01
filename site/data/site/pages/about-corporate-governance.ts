/**
 * Page-only copy for /about/corporate-governance (CGOV), verbatim from about-corporate-governance.md.
 * The document lists (§3) are in data/site/documents.ts (CGOV_DOCUMENTS).
 */
import type { ContactCtaBandProps } from "@/components/sections/forms/ContactCtaBand";

/** CGOV §1 (PageIntro default; the hidden button and image are not built) */
export const CGOV_INTRO = {
  title: "Corporate governance",
  body: "How ESR is governed, who is accountable for what, and the documentation behind it. Everything on this page is available to download.",
};

/** CGOV "Sustainability governance" CTA band (1937:24064) → /sustainability/governance */
export const CGOV_SUSTAINABILITY: ContactCtaBandProps = {
  title: "Sustainability governance",
  body: "For how we govern and manage sustainability across the group, see our sustainability governance and management page.",
  cta: { label: "Read more", href: "/sustainability/governance" },
};
