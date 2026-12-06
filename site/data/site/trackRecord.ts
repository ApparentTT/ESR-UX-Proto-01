/**
 * "Our investment track record" (Figma InvestmentTrackRecord 973:14141; Japan 1990:23519), verbatim:
 * five bold stats, the fifth with its side label. The AUM bar chart was removed from the wireframe.
 */
import type { TrackRecordProps } from "@/components/sections/stats/TrackRecord";

export const TRACK_RECORD: TrackRecordProps = {
  title: "Our investment track record",
  sub: "Two decades of raising, deploying and returning capital across market cycles.",
  stats: [
    { value: "$28bn", label: "AUM" },
    { value: "$2.8bn", label: "Aligned co-investment" },
    { value: "$9bn", label: "Development pipeline" },
    { value: "11", label: "APAC markets" },
    { value: "12/20", sideLabel: "Top global limited partners", label: "Diversified relationships" },
  ],
};

/** /jp/investors */
export const JP_TRACK_RECORD: TrackRecordProps = {
  title: "Our track record in Japan",
  sub: "More than a decade of developing, owning and managing logistics assets across Japan.",
  stats: [
    { value: "¥X.Xtn", label: "AUM" },
    { value: "¥XXXbn", label: "Aligned co-investment" },
    { value: "¥XXXbn", label: "Development pipeline" },
    { value: "XX", label: "Logistics assets in Japan" },
    { value: "XX", sideLabel: "Investors in our Japan funds", label: "Diversified relationships" },
  ],
};
