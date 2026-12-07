import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageIntro } from "@/components/sections/PageIntro";
import { OpenRolesBrowser } from "@/components/sections/careers/OpenRolesBrowser";
import { MARKETS, OPEN_ROLES_COPY } from "@/data/site/openRoles";

export const metadata: Metadata = { title: "Open roles | ESR — website prototype" };

/**
 * /about/our-people/open-roles: the Open roles page (Figma "OpenRoles local" 2339:628, the primary layout for Group
 * and local). On the live Group site the market comes from the visitor's IP address; the prototype stands in a
 * visitor from Australia and New Zealand. Reached from "See all open roles" on Our people.
 */
export default function OpenRolesPage() {
  const market = MARKETS.anz;
  return (
    <PageShell
      breadcrumb={[
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
        { label: "Our people", href: "/about/our-people" },
        { label: "Open roles", href: null },
      ]}
    >
      <PageIntro title={OPEN_ROLES_COPY.title} body={OPEN_ROLES_COPY.sub(market.name)} pb="sm" />
      <OpenRolesBrowser market={market} enquiryHref="/about/our-people#careers-enquiry" />
    </PageShell>
  );
}
