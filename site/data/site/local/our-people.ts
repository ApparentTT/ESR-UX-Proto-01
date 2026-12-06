/**
 * /jp/our-people: OurPeople local (Primary wireframes 1273:80361, mobile 1273:80362), verbatim.
 * The intro, values, stats, benefits, "Talent development", quote carousel and careers form are word for word the
 * group versions (data/site/pages/our-people.ts, careers, stats, quoteCarousels). The local page has its own purpose
 * line, "Benefits" (not "Group benefits"), "Open roles in [Market]", and leaves out "Mobility and growth at ESR".
 */
import { PEOPLE_PURPOSE } from "@/data/site/careers";

export const JP_PEOPLE_PURPOSE = {
  ...PEOPLE_PURPOSE,
  body: "[Purpose statement to be supplied by ESR. One to two sentences on why ESR exists and what it is building towards in [Market].]",
};

export const JP_PEOPLE_BENEFITS_TITLE = "Benefits";
