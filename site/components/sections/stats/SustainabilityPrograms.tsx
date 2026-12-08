import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { PAD, T } from "@/components/ui/type";

/**
 * "Our programs" (Group_SustainabilityOverview Programs 2174:21260, mobile 2180:21564).
 * Three objective groups (2px ink rule, number, title, "N programs") with program tiles:
 * a 148px surface visual panel (number top left, 80px white circle with a 40px Material Symbols icon),
 * then a Medium 18 title and a muted 14 description.
 * Desktop: objective 1 runs five across; objectives 2 and 3 share the next row (2 + 3 tiles).
 * Mobile (<768): stacked horizontal tiles, 48px icon circle on the left, the count shows as a bare number.
 *
 * With `progress` (Local_SustainabilityOverview 2265:354, mobile 2265:738) each program carries a status:
 * a summary panel ("4 of 10 programs completed in Japan", a 10-segment bar and a note) sits above the
 * groups, completed tiles show check_circle in the visual and a surface "Completed in Japan" footer,
 * the rest an "In progress" (pending) footer. On mobile completed tiles take the surface fill.
 * `summaryFrom` hides the summary panel until that many programs are completed (client feedback round: Japan
 * shows it from 6, a future version), while the per-program status stays on the tiles.
 */
export type ProgramStatus = "completed" | "in-progress";

export type Program = {
  num: string;
  /** Material Symbols Rounded ligature */
  icon: string;
  title: string;
  body: string;
  status?: ProgramStatus;
};

export type ProgramObjective = { num: string; title: string; programs: Program[] };

export type ProgramsProgress = {
  /** After the "N of M" count, e.g. "programs completed in Japan" */
  label: string;
  note: string;
  completedLabel: string;
  inProgressLabel: string;
  /** Show the summary panel only once this many programs are completed (default: always) */
  summaryFrom?: number;
};

/** lg column spans (out of 5) and inner tile columns per objective, in Figma order */
const SPAN = ["lg:col-span-5", "lg:col-span-2", "lg:col-span-3"];
const COLS: Record<number, string> = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  5: "md:grid-cols-3 lg:grid-cols-5",
};

export function SustainabilityPrograms({
  title,
  sub,
  objectives,
  progress,
  id = "programs",
}: {
  title: string;
  sub: string;
  objectives: ProgramObjective[];
  progress?: ProgramsProgress;
  id?: string;
}) {
  const headingId = `${id}-heading`;
  const all = objectives.flatMap((o) => o.programs);
  const done = all.filter((p) => p.status === "completed").length;

  return (
    <Section id={id} aria-labelledby={headingId} className={PAD.block} containerClassName="flex flex-col gap-8 lg:gap-11">
      <div className="flex flex-col gap-3 lg:flex-row lg:justify-between lg:gap-3">
        <h2 id={headingId} className={`${T.h40b} lg:w-[671px] lg:shrink-0`}>
          {title}
        </h2>
        <p className={`${T.sub18} lg:max-w-[538px] lg:flex-1 lg:leading-[1.48]`}>{sub}</p>
      </div>

      {progress && done >= (progress.summaryFrom ?? 0) && (
        <div className="flex flex-col gap-3 rounded-control bg-surface p-4 md:p-6">
          <p className="flex flex-wrap items-baseline gap-x-2.5">
            <span className="text-[24px] font-bold leading-[1.2] text-ink lg:text-[32px]">
              {done} of {all.length}
            </span>
            <span className="text-[14px] text-muted-surface lg:text-[16px]">{progress.label}</span>
          </p>
          <div
            role="meter"
            aria-label={progress.label}
            aria-valuemin={0}
            aria-valuemax={all.length}
            aria-valuenow={done}
            aria-valuetext={`${done} of ${all.length}`}
            className="flex gap-1"
          >
            {all.map((p, i) => (
              <span key={p.num} className={`h-1.5 flex-1 rounded-full ${i < done ? "bg-ink" : "bg-[#D1D5DB]"}`} />
            ))}
          </div>
          <p className="text-[12px] leading-[1.45] text-muted-surface lg:text-[13px]">{progress.note}</p>
        </div>
      )}

      <div className="grid gap-12 lg:grid-cols-5 lg:gap-x-5">
        {objectives.map((o, oi) => (
          <div key={o.num} className={`flex flex-col gap-4 ${SPAN[oi] ?? "lg:col-span-5"}`}>
            <h3 className="flex items-center gap-2 border-t-2 border-ink pt-3.5 md:gap-3">
              <span className="text-[12px] font-medium text-muted md:text-[14px]">{o.num}</span>
              <span className="flex-1 text-[16px] font-medium text-ink md:text-[18px]">{o.title}</span>
              <span className="text-[12px] text-muted md:text-[14px]">
                <span className="md:hidden">{o.programs.length}</span>
                <span className="hidden md:inline">{o.programs.length} programs</span>
              </span>
            </h3>
            <ul role="list" className={`grid gap-3 md:gap-5 ${COLS[o.programs.length] ?? "md:grid-cols-3"}`}>
              {o.programs.map((p) => (
                <ProgramTile key={p.num} program={p} progress={progress} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

function ProgramTile({ program: p, progress }: { program: Program; progress?: ProgramsProgress }) {
  const completed = progress && p.status === "completed";
  const statusLabel = progress ? (completed ? progress.completedLabel : progress.inProgressLabel) : null;
  return (
    <li
      className={`flex items-start gap-4 overflow-hidden rounded-control border border-[#D1D5DB] p-4 md:flex-col md:items-stretch md:gap-0 md:bg-white md:p-0 ${
        completed ? "bg-surface" : "bg-white"
      }`}
    >
      {/* Mobile icon */}
      <span className="flex size-12 shrink-0 items-center justify-center self-center rounded-full bg-white md:hidden">
        <Icon name={p.icon} size={24} className="text-ink" />
      </span>
      {/* Desktop visual panel */}
      <div className="relative hidden h-[148px] items-center justify-center bg-surface md:flex">
        <span className="absolute left-4 top-3.5 text-[12px] font-medium text-muted">{p.num}</span>
        {completed && <Icon name="check_circle" size={22} className="absolute right-4 top-3 text-ink" />}
        <span className="flex size-20 items-center justify-center rounded-full bg-white">
          <Icon name={p.icon} size={40} className="text-ink" />
        </span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1 md:gap-1.5 md:p-5">
        <h4 className="text-[16px] font-medium leading-[22px] text-ink md:text-[18px] md:leading-6">{p.title}</h4>
        <p className="text-[13px] leading-[18px] text-muted md:text-[14px] md:leading-5">{p.body}</p>
        {statusLabel && (
          <p className={`mt-1 flex items-center gap-1.5 text-[12px] md:hidden ${completed ? "font-medium text-ink" : "text-muted"}`}>
            <Icon name={completed ? "check_circle" : "pending"} size={16} />
            {statusLabel}
          </p>
        )}
      </div>
      {statusLabel && (
        <p
          className={`mt-auto hidden items-center gap-2 border-t border-[#D1D5DB] px-5 py-3.5 text-[13px] md:flex ${
            completed ? "bg-surface font-medium text-ink" : "text-muted"
          }`}
        >
          <Icon name={completed ? "check_circle" : "pending"} size={18} />
          {statusLabel}
        </p>
      )}
    </li>
  );
}
