import { SiteHeader } from "./nav/SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { PageBreadcrumb, type Crumb } from "./PageBreadcrumb";

/**
 * Group page frame: header, main and footer. breadcrumb: the trail drawn under the header on inner pages
 * (rendered first in main); leave it out on the homepage and on pages that draw their own trail in the hero.
 */
export function PageShell({ children, breadcrumb }: { children: React.ReactNode; breadcrumb?: Crumb[] }) {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        {breadcrumb && <PageBreadcrumb items={breadcrumb} />}
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
