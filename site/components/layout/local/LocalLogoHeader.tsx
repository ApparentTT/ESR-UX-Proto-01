import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { LOCAL_SITE } from "@/config/local-nav";

/**
 * Logo-only header for the local pages that live on HubSpot (property tour detail, registration and
 * confirmation): the ESR logo, linked to the local home, and nothing else (no menus, search, market or
 * language). Same 72px bar, gutters and bottom rule as LocalHeader.
 */
export function LocalLogoHeader() {
  return (
    <header className="relative z-40">
      <div className="sb-bleed relative bg-white shadow-[inset_0_-1px_0_#E5E7EB]">
        <div className="mx-auto flex h-[72px] max-w-(--page-max) items-center px-6 md:px-10 nav:px-[67px]">
          <Link href={LOCAL_SITE.home} aria-label={LOCAL_SITE.homeLabel} className="inline-flex rounded-btn">
            <Logo />
          </Link>
        </div>
      </div>
    </header>
  );
}
