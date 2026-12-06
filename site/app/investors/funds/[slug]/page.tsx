import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { FundDetail } from "@/components/sections/funds/FundDetail";
import { FUND_PAGES } from "@/data/site/funds";

type Params = { params: Promise<{ slug: string }> };

/** One static page per flagship fund card; any other slug is a 404. */
export const dynamicParams = false;
export function generateStaticParams() {
  return FUND_PAGES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const fund = FUND_PAGES.find((f) => f.slug === slug);
  return { title: `${fund?.name ?? "Fund"} | ESR — website prototype` };
}

/**
 * /investors/funds/[slug]: Figma "Fund Detail" (1289:101635 desktop, 1289:101636 mobile). Placeholder wireframe
 * content for every fund. Header active item: Investment management.
 */
export default async function FundDetailPage({ params }: Params) {
  const { slug } = await params;
  if (!FUND_PAGES.some((f) => f.slug === slug)) notFound();
  return (
    <PageShell breadcrumb={[{ label: "Home", href: "/" }, { label: "Investment management", href: "/investors" }, { label: "Funds", href: "/investors#flagship-funds" }, { label: "[Fund name]", href: null }]}>
      <FundDetail />
    </PageShell>
  );
}
