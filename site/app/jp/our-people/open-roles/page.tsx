import type { Metadata } from "next";
import { LocalPageShell } from "@/components/layout/local/LocalPageShell";
import { PageIntro } from "@/components/sections/PageIntro";
import { OpenRolesBrowser } from "@/components/sections/careers/OpenRolesBrowser";
import { MARKETS, OPEN_ROLES_COPY } from "@/data/site/openRoles";

export const metadata: Metadata = { title: "Open roles | ESR Japan — website prototype" };

/**
 * /jp/our-people/open-roles: the Open roles page on the Japan local site (same layout as Group, Figma 2339:628).
 * Set to the market (Japan); visitors can change country or search all countries.
 */
export default function JapanOpenRolesPage() {
  const market = MARKETS.jp;
  return (
    <LocalPageShell
      breadcrumb={[
        { label: "Home", href: "/jp" },
        { label: "About", href: "/jp/about" },
        { label: "Our people", href: "/jp/our-people" },
        { label: "Open roles", href: null },
      ]}
    >
      <PageIntro title={OPEN_ROLES_COPY.title} body={OPEN_ROLES_COPY.sub(market.name)} pb="sm" />
      <OpenRolesBrowser market={market} enquiryHref="/jp/our-people#careers-enquiry" />
    </LocalPageShell>
  );
}
