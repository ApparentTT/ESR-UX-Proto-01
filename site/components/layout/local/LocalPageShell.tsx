import { LocalFooter } from "./LocalFooter";
import { LocalHeader } from "./LocalHeader";
import { LocalLogoHeader } from "./LocalLogoHeader";
import { PageBreadcrumb, type Crumb } from "../PageBreadcrumb";

/**
 * Page frame for the Japan local market site (/jp): the local header and footer around the page. breadcrumb:
 * the trail drawn under the header on inner pages ("Home" is /jp); leave it out on the homepage and on pages
 * that draw their own trail. header "logo": the logo-only header of the pages hosted on HubSpot (property tours).
 */
export function LocalPageShell({
  children,
  breadcrumb,
  header = "full",
}: {
  children: React.ReactNode;
  breadcrumb?: Crumb[];
  header?: "full" | "logo";
}) {
  return (
    <>
      {header === "logo" ? <LocalLogoHeader /> : <LocalHeader />}
      <main id="main" tabIndex={-1} className="outline-none">
        {breadcrumb && <PageBreadcrumb items={breadcrumb} />}
        {children}
      </main>
      <LocalFooter />
    </>
  );
}
