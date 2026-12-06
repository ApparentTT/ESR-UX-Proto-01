import { Container } from "@/components/layout/Container";
import { Breadcrumb, type Crumb } from "@/components/sections/local/LocalIntro";

/** "Home / Our portfolio / Properties / Find a property", drawn on every property search frame (e.g. 1994:25413). */
const CRUMBS: Crumb[] = [
  { label: "Home", href: "/" },
  { label: "Our portfolio", href: "/portfolio" },
  { label: "Properties", href: "/portfolio/properties" },
  { label: "Find a property", href: null },
];

/** The property search breadcrumb, 40 tall above the search entry or the filter bar (it scrolls away; the bar stays sticky). */
export function SearchBreadcrumb({ bg = "white" }: { bg?: "white" | "surface" }) {
  return (
    <div className={bg === "surface" ? "bg-surface" : "bg-white"}>
      <Container className="pb-1 pt-4 md:pt-5">
        <Breadcrumb items={CRUMBS} />
      </Container>
    </div>
  );
}
