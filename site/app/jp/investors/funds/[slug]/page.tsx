import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocalPageShell } from "@/components/layout/local/LocalPageShell";
import { FundDetail } from "@/components/sections/funds/FundDetail";
import { JP_FUND_PAGES } from "@/data/site/funds";

type Params = { params: Promise<{ slug: string }> };

/** One static page per Japan fund card; any other slug is a 404. */
export const dynamicParams = false;
export function generateStaticParams() {
  return JP_FUND_PAGES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const fund = JP_FUND_PAGES.find((f) => f.slug === slug);
  return { title: `${fund?.name ?? "Fund"} | ESR Japan — website prototype` };
}

/**
 * /jp/investors/funds/[slug]: the Fund detail template (1289:101635, drawn with the Japan local header and footer)
 * for the funds on /jp/investors. Same placeholder content as the group fund pages. Local nav: Investment management.
 */
export default async function JapanFundDetailPage({ params }: Params) {
  const { slug } = await params;
  if (!JP_FUND_PAGES.some((f) => f.slug === slug)) notFound();
  return (
    <LocalPageShell breadcrumb={[{ label: "Home", href: "/jp" }, { label: "Investment management", href: "/jp/investors" }, { label: "Funds", href: "/jp/investors#flagship-funds" }, { label: "[Fund name]", href: null }]}>
      <FundDetail />
    </LocalPageShell>
  );
}
