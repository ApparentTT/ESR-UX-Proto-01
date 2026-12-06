import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocalPageShell } from "@/components/layout/local/LocalPageShell";
import { TourDetail } from "@/components/sections/local/TourDetail";
import { JP_TOUR_PAGE, JP_TOURS } from "@/data/site/local/property-tours";
import { jpPropertyHref } from "@/data/site/local/property-detail";

type Props = { params: Promise<{ tour: string }> };

const bookable = JP_TOURS.filter((t) => !t.past && t.detail);

export function generateStaticParams() {
  return bookable.map((t) => ({ tour: t.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tour } = await params;
  const t = bookable.find((x) => x.id === tour);
  return { title: `${t ? `${t.name} – ${t.detail!.property}` : "Property tour"} | ESR Japan — website prototype` };
}

/**
 * /jp/property-tours/[tour]: a tour page with its registration form (PropertyTours — 02 Tour detail + sign-up form
 * 1991:23815, mobile 1993:24863) and, after Register, the confirmation (03 Registered 1991:24052, mobile
 * 1993:25028). Reached from Sign-up on /jp/property-tours. Local nav: Our portfolio. The page draws its own
 * breadcrumb (with the event name), so the shell's is not used.
 */
export default async function JapanPropertyTourPage({ params }: Props) {
  const { tour } = await params;
  const t = bookable.find((x) => x.id === tour);
  if (!t) notFound();
  return (
    <LocalPageShell>
      <TourDetail tour={t} copy={JP_TOUR_PAGE} propertyHref={jpPropertyHref(t.detail!.property)} />
    </LocalPageShell>
  );
}
