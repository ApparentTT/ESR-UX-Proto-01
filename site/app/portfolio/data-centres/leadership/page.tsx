import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageIntro } from "@/components/sections/PageIntro";
import { LeaderCards } from "@/components/sections/blocks/LeaderCards";
import { ContactCtaBand } from "@/components/sections/forms/ContactCtaBand";
import { DC_LEAD_CONTACT_CTA, DC_LEAD_INTRO, DC_LEADERS, DC_REGION_LABELS } from "@/data/site/pages/data-centres-leadership";

export const metadata: Metadata = { title: "Data centre leadership | ESR — website prototype" };

const MANAGEMENT = DC_LEADERS.filter((l) => l.group === "Data centre management team");
const REGIONAL = DC_LEADERS.filter((l) => l.group === "Regional leadership");

/** /portfolio/data-centres/leadership: DataCentre_Leadership (1697:89429, mob 1697:90152). Header active item: Our portfolio. */
export default function DataCentreLeadershipPage() {
  return (
    <PageShell>
      {/* §1 display intro, as on Our leadership */}
      <PageIntro variant="display" subSize={20} pb="md" title={DC_LEAD_INTRO.title} body={DC_LEAD_INTRO.body} />
      {/* §2 "Leaders": the management team five across with a short bio, then the regional leaders under their
          market labels. "Read full bio" opens the bio drawer, as on Our leadership. */}
      <LeaderCards
        showSummary
        groups={[
          { title: MANAGEMENT[0]?.group, leaders: MANAGEMENT, columns: 5 },
          { title: REGIONAL[0]?.group, leaders: REGIONAL, cardLabels: DC_REGION_LABELS },
        ]}
      />
      {/* §3 contact band */}
      <ContactCtaBand {...DC_LEAD_CONTACT_CTA} />
    </PageShell>
  );
}
