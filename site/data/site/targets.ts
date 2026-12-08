/**
 * SUS "Our programs" (Group_SustainabilityOverview Programs 2174:21260, mobile 2180:21564), verbatim.
 * Replaces the earlier "Our targets" progress cards (hidden in Figma). Three objectives, ten programs,
 * each with a Material Symbols Rounded icon.
 * The Japan local overview (Local_SustainabilityOverview 2265:354) adds a status per program.
 */
import type { ProgramObjective, ProgramsProgress } from "@/components/sections/stats/SustainabilityPrograms";

const DESC = "[One-sentence description from the program]";

export const SUS_PROGRAMS_HEADING = {
  title: "Our programs",
  sub: "Ten programs deliver our three sustainability objectives. Each one is tracked across our markets.",
};

export const SUS_PROGRAMS: ProgramObjective[] = [
  {
    num: "01",
    title: "Sustain climate and nature",
    programs: [
      { num: "01", icon: "energy_savings_leaf", title: "Net Zero Transition", body: DESC },
      { num: "02", icon: "thunderstorm", title: "Physical Climate Risk", body: DESC },
      { num: "03", icon: "solar_power", title: "Grid-scale Renewables", body: DESC },
      { num: "04", icon: "roofing", title: "Property-scale Renewables", body: DESC },
      { num: "05", icon: "forest", title: "Nature", body: DESC },
    ],
  },
  {
    num: "02",
    title: "Deliver sustainable properties",
    programs: [
      { num: "06", icon: "workspace_premium", title: "Sustainable Building Certifications", body: DESC },
      { num: "07", icon: "monitoring", title: "Building Attributes Benchmarking", body: DESC },
    ],
  },
  {
    num: "03",
    title: "Support community",
    programs: [
      { num: "08", icon: "volunteer_activism", title: "Community Engagement", body: DESC },
      { num: "09", icon: "diversity_3", title: "Diversity, Equity & Inclusion", body: DESC },
      { num: "10", icon: "handshake", title: "Modern Slavery", body: DESC },
    ],
  },
];

/* ---------- Japan local overview (2265:354, mobile 2265:738) ---------- */

export const JP_SUS_PROGRAMS_HEADING = {
  title: "Our programs",
  sub: "Our Group programs, and what we’ve achieved in Japan.",
};

/** Programs completed in Japan (by number); the rest show "In progress" */
const JP_COMPLETED = new Set(["01", "03", "06", "08"]);

export const JP_SUS_PROGRAMS: ProgramObjective[] = SUS_PROGRAMS.map((o) => ({
  ...o,
  programs: o.programs.map((p) => ({ ...p, status: JP_COMPLETED.has(p.num) ? "completed" : "in-progress" })),
}));

export const JP_SUS_PROGRESS: ProgramsProgress = {
  label: "programs completed in Japan",
  note: "Status is updated by the Japan team as programs are completed.",
  completedLabel: "Completed in Japan",
  inProgressLabel: "In progress",
  /** The "X of 10 completed" panel is a future version: shown once Japan has completed 6 or more */
  summaryFrom: 6,
};
