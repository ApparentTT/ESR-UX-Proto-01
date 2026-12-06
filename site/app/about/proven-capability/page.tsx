import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageIntro } from "@/components/sections/PageIntro";
import { MediaCardGrid } from "@/components/sections/cards/MediaCardGrid";
import { CaseStudyListing } from "@/components/sections/listings/CaseStudyListing";
import { ContactCtaBand } from "@/components/sections/forms/ContactCtaBand";
import { CAP_LISTING } from "@/data/site/caseStudies";
import { CAP_CONTACT_CTA } from "@/data/site/offices";
import { CAP_EXPLORE_CARDS, CAP_INTRO } from "@/data/site/pages/about-proven-capability";

export const metadata: Metadata = { title: "Proven capability | ESR — website prototype" };

/** /about/proven-capability (CAP): Group_ProvenCapability (1289:114655, mobile 1289:114663). Header active item: About. */
export default function ProvenCapabilityPage() {
  return (
    <PageShell breadcrumb={[{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Proven capability", href: null }]}>
      <PageIntro title={CAP_INTRO.title} body={CAP_INTRO.body} pb="sm" />
      {/* "Case studies": Category / Market + chips + Sort, results line, 9 inert case-study cards.
          Loads in the designed state (Customer + Japan chips). */}
      <CaseStudyListing variant="capCaseStudies" {...CAP_LISTING} />
      {/* Two link cards: Invest with ESR, View our portfolio. No section heading, so the card titles are h2. */}
      <MediaCardGrid variant="explore2" cards={CAP_EXPLORE_CARDS} cardHeadingLevel="h2" />
      {/* "Talk to us about your next facility" → /contact */}
      <ContactCtaBand {...CAP_CONTACT_CTA} />
    </PageShell>
  );
}
