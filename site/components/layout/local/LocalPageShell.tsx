import { LocalFooter } from "./LocalFooter";
import { LocalHeader } from "./LocalHeader";
import { PageBreadcrumb, type Crumb } from "../PageBreadcrumb";

/**
 * Page frame for the Japan local market site (/jp): the local header and footer around the page. breadcrumb:
 * the trail drawn under the header on inner pages ("Home" is /jp); leave it out on the homepage and on pages
 * that draw their own trail.
 */
export function LocalPageShell({ children, breadcrumb }: { children: React.ReactNode; breadcrumb?: Crumb[] }) {
  return (
    <>
      <LocalHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        {breadcrumb && <PageBreadcrumb items={breadcrumb} />}
        {children}
      </main>
      <LocalFooter />
    </>
  );
}
