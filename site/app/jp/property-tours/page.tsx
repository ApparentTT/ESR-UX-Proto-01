import type { Metadata } from "next";
import { LocalPageShell } from "@/components/layout/local/LocalPageShell";
import { FormBlock } from "@/components/sections/forms/FormBlock";
import { LocalIntro } from "@/components/sections/local/LocalIntro";
import { PropertyTours } from "@/components/sections/local/PropertyTours";
import { TourPropertyCards } from "@/components/sections/local/TourPropertyCards";
import { JP_TOURS, JP_TOURS_COPY, JP_TOURS_INTRO, JP_TOURS_NEWSLETTER_ID, JP_TOURS_PROPERTIES } from "@/data/site/local/property-tours";

export const metadata: Metadata = { title: "Property tours | ESR Japan — website prototype" };

type Props = { searchParams: Promise<{ state?: string; registered?: string }> };

/**
 * /jp/property-tours: Local_PropertyTours (Primary wireframes 1340:77584, mobile 1340:77585) with its clicked
 * state and annotation (pins open a card and highlight the tour in the list). Local nav: Our portfolio.
 * States: ?registered=<tour id> is "04 Back to tours (registered)" (1993:24599, mobile 1993:25417), reached from
 * a tour page's "Back to all tours"; ?state=no-tours is the no-upcoming-tours state (1911:2, 1911:47).
 */
export default async function JapanPropertyToursPage({ searchParams }: Props) {
  const { state, registered } = await searchParams;
  return (
    <LocalPageShell>
      <LocalIntro variant="display" breadcrumb={JP_TOURS_INTRO.breadcrumb} title={JP_TOURS_INTRO.title} body={JP_TOURS_INTRO.body} />
      {/* "Upcoming tours" map + "All tours" list, sharing the selected pin */}
      <PropertyTours
        tours={JP_TOURS}
        copy={JP_TOURS_COPY}
        registered={registered ?? null}
        empty={state === "no-tours"}
        notifyId={JP_TOURS_NEWSLETTER_ID}
      />
      <TourPropertyCards {...JP_TOURS_PROPERTIES} />
      {/* "Hear about the next tour" (Forms Journey 03); "Notify me about new tours" scrolls here */}
      <FormBlock variant="nextTour" id={JP_TOURS_NEWSLETTER_ID} />
    </LocalPageShell>
  );
}
