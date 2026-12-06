import { Container } from "./Container";
import { Breadcrumb, type Crumb } from "@/components/sections/local/LocalIntro";

export type { Crumb };

/**
 * The page breadcrumb row drawn under the header on inner pages ("Breadcrumb / desktop" 1994:25271): a white
 * 40px row, 13px muted links split by "  /  ", the current page last and unlinked. Padding 24 / 8 at 1440
 * (20 / 4 at 390), on the page gutter. "Home" goes to the site's own homepage.
 */
export function PageBreadcrumb({ items }: { items: Crumb[] }) {
  return (
    <div className="bg-white">
      <Container className="pb-1 pt-5 md:pb-2 md:pt-6">
        <Breadcrumb items={items} />
      </Container>
    </div>
  );
}
