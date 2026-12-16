"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { TextLink } from "@/components/ui/TextLink";
import { HIT } from "@/components/ui/type";
import type { Leader } from "@/data/site/leaders";

/**
 * Leader cards that expand in the grid (Our leadership "Leaders" 1918:187, Japan 1918:397; card 1915:21713, mobile card
 * 1920:21905; expanded card: "Bio: expand in the grid" frames on the wireframe).
 * Card: a 340px-tall photo (r8), SemiBold 20 name, Medium 15 muted role, an optional Regular 15 short bio clamped to
 * three lines, then "Read full bio →". Mobile: a horizontal card, 96 x 116 photo beside the text.
 * "Read full bio" grows that card in place to 2 columns x 2 rows of its grid (on a grid of 2+ columns; it opens toward
 * the side with room) and the other cards reflow around it with a FLIP glide. The expanded card: photo, Bold name,
 * role, the full bio, "LinkedIn profile", prev / next through the group and a collapse button. One open at a time;
 * Escape or collapse closes it and focus returns to the card's link. On one column it simply grows in place.
 *
 * Groups: Bold 24 titles over each group. `sharedRow` lays the first N groups side by side on one 3-column row (the
 * Independent Chair beside the Co-founders); the rest run four across. Untitled groups render without a heading.
 */
export type LeaderCardGroup = {
  title?: string;
  leaders: Leader[];
  /** Cards per row from 1024 (default 4; DC leadership's management team runs 5 across) */
  columns?: 4 | 5;
  /** A location label over each card, by index (DC leadership's regional leaders: "Australia", "Japan", "Korea") */
  cardLabels?: string[];
};

export function LeaderCards({
  groups,
  sharedRow = 0,
  showSummary = false,
  className = "",
}: {
  groups: LeaderCardGroup[];
  sharedRow?: number;
  /** Short bio on the card (Japan leadership), clamped to three lines */
  showSummary?: boolean;
  className?: string;
}) {
  /** The open card: its group and index */
  const [open, setOpen] = useState<{ g: number; i: number } | null>(null);
  /** Columns of the open card's grid, measured (2 at md, 4 or 5 from lg, 1 on mobile) */
  const [cols, setCols] = useState(1);
  const items = useRef(new Map<string, HTMLLIElement>());
  const lists = useRef(new Map<number, HTMLUListElement>());
  const snapshot = useRef<{ rects: Map<string, DOMRect>; from: string | null; to: string | null } | null>(null);
  const focusAfter = useRef<{ key: string; target: "card" | "panel" } | null>(null);

  const measureCols = (g: number) => {
    const ul = lists.current.get(g);
    if (!ul) return 1;
    return getComputedStyle(ul).gridTemplateColumns.split(" ").filter(Boolean).length;
  };

  /** Records every card's position, then switches the open card (the layout effect plays the glide) */
  const go = useCallback(
    (next: { g: number; i: number } | null) => {
      const rects = new Map<string, DOMRect>();
      items.current.forEach((el, k) => rects.set(k, el.getBoundingClientRect()));
      const from = open ? `${open.g}-${open.i}` : null;
      const to = next ? `${next.g}-${next.i}` : null;
      snapshot.current = { rects, from, to };
      if (next) {
        setCols(measureCols(next.g));
        focusAfter.current = { key: to!, target: "panel" };
      } else if (from) {
        focusAfter.current = { key: from, target: "card" };
      }
      setOpen(next);
    },
    [open],
  );

  // Keep the span right when the window crosses a breakpoint
  useEffect(() => {
    if (!open) return;
    const ul = lists.current.get(open.g);
    if (!ul) return;
    const ro = new ResizeObserver(() => setCols(measureCols(open.g)));
    ro.observe(ul);
    return () => ro.disconnect();
  }, [open]);

  // FLIP: every card glides from where it was; the opening card is revealed from its old size with a clip
  useLayoutEffect(() => {
    const snap = snapshot.current;
    snapshot.current = null;
    if (snap) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const ease = "cubic-bezier(0.22, 1, 0.36, 1)";
      items.current.forEach((el, k) => {
        const first = snap.rects.get(k);
        if (!first || reduce) return;
        const last = el.getBoundingClientRect();
        const dx = first.left - last.left;
        const dy = first.top - last.top;
        if (k === snap.to) {
          const r = Math.max(0, last.width - first.width);
          const b = Math.max(0, last.height - first.height);
          el.animate(
            [
              { transform: `translate(${dx}px, ${dy}px)`, clipPath: `inset(0 ${r}px ${b}px 0 round 12px)` },
              { transform: "none", clipPath: "inset(0 0 0 0 round 12px)" },
            ],
            { duration: 560, easing: ease },
          );
          el.querySelector("[data-bio-content]")?.animate(
            [
              { opacity: 0, transform: "translateY(12px)" },
              { opacity: 1, transform: "none" },
            ],
            { duration: 380, delay: 200, easing: ease, fill: "backwards" },
          );
        } else if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
          el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], { duration: 520, easing: ease });
        }
      });
    }
    const f = focusAfter.current;
    focusAfter.current = null;
    if (f) {
      const el = items.current.get(f.key);
      if (f.target === "panel" && el) {
        el.querySelector<HTMLElement>("[data-bio-heading]")?.focus({ preventScroll: true });
        // Bring the open card into view if it isn't already
        const r = el.getBoundingClientRect();
        if (r.top < 80 || r.bottom > window.innerHeight) el.scrollIntoView({ block: "start", behavior: "smooth" });
      } else el?.querySelector<HTMLElement>("[data-bio-trigger]")?.focus({ preventScroll: true });
    }
  }, [open, cols]);

  const shared = groups.slice(0, sharedRow);
  const rest = groups.slice(sharedRow);

  const list = (g: LeaderCardGroup, gi: number, className: string) => {
    const isOpenHere = open?.g === gi;
    return (
      <ul
        role="list"
        ref={(el) => {
          if (el) lists.current.set(gi, el);
          else lists.current.delete(gi);
        }}
        className={`grid ${isOpenHere && cols >= 2 ? "grid-flow-row-dense" : ""} ${className}`}
      >
        {g.leaders.map((l, i) => {
          const key = `${gi}-${i}`;
          const expanded = isOpenHere && open?.i === i;
          let style: CSSProperties | undefined;
          if (expanded && cols >= 2) {
            const col = i % cols;
            const start = Math.min(col, cols - 2);
            style = { gridColumn: `${start + 1} / span 2`, gridRow: `${Math.floor(i / cols) + 1} / span 2` };
          }
          return (
            <LeaderCard
              key={`${l.name}-${i}`}
              ref={(el) => {
                if (el) items.current.set(key, el);
                else items.current.delete(key);
              }}
              leader={l}
              showSummary={showSummary}
              label={g.cardLabels?.[i]}
              expanded={expanded}
              style={style}
              onOpen={() => go({ g: gi, i })}
              onClose={() => go(null)}
              onStep={(d) => go({ g: gi, i: (i + d + g.leaders.length) % g.leaders.length })}
              count={g.leaders.length}
            />
          );
        })}
      </ul>
    );
  };

  return (
    <Section className={`pb-12 md:pb-16 lg:pb-20 ${className || "pt-2"}`} containerClassName="flex flex-col gap-12 lg:gap-14">
      {shared.length > 0 && (
        <div className="flex flex-col gap-12 lg:grid lg:grid-cols-3 lg:gap-6">
          {shared.map((g, gi) => (
            <div key={g.title} className="flex flex-col gap-4 lg:gap-5" style={{ gridColumn: `span ${g.leaders.length}` }}>
              {g.title && <h2 className="text-[20px] font-semibold leading-[1.3] text-ink lg:text-[22px]">{g.title}</h2>}
              {list(g, gi, `gap-6 md:grid-cols-2 lg:gap-6 ${g.leaders.length > 1 ? "lg:grid-cols-2" : "lg:grid-cols-1"}`)}
            </div>
          ))}
        </div>
      )}
      {rest.map((g, ri) => (
        <div key={g.title ?? ri} className="flex flex-col gap-4 lg:gap-5">
          {g.title && <h2 className="text-[20px] font-semibold leading-[1.3] text-ink lg:text-[22px]">{g.title}</h2>}
          {list(
            g,
            sharedRow + ri,
            `gap-6 md:grid-cols-2 md:gap-x-6 md:gap-y-10 lg:gap-x-6 lg:gap-y-12 ${g.columns === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"}`,
          )}
        </div>
      ))}
    </Section>
  );
}

function titleLines(l: Leader) {
  return Array.isArray(l.title) ? l.title : [l.title];
}

function LeaderCard({
  ref,
  leader: l,
  showSummary,
  label,
  expanded,
  style,
  onOpen,
  onClose,
  onStep,
  count,
}: {
  ref: (el: HTMLLIElement | null) => void;
  leader: Leader;
  showSummary: boolean;
  label?: string;
  expanded: boolean;
  style?: CSSProperties;
  onOpen: () => void;
  onClose: () => void;
  onStep: (d: 1 | -1) => void;
  count: number;
}) {
  const headingId = `bio-${l.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  if (expanded) {
    return (
      <li
        ref={ref}
        style={style}
        className="relative z-[1] flex scroll-mt-24 flex-col overflow-hidden rounded-card bg-surface"
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.stopPropagation();
            onClose();
          }
        }}
      >
        <section aria-labelledby={headingId} className="flex flex-1 flex-col">
          {label && (
            <p className="flex items-center gap-1.5 px-6 pt-5 text-[11px] font-semibold uppercase leading-[1.2] tracking-[0.04em] text-muted-surface md:px-8">
              <Icon name="location_on" size={16} />
              {label}
            </p>
          )}
          {/* The photo takes up whatever height the two grid rows leave, so the card never has a gap under the bio */}
          <div className="relative flex h-[260px] flex-col md:h-auto md:min-h-[300px] md:flex-1">
            <div aria-hidden="true" className="flex-1 bg-line" />
            <button
              type="button"
              onClick={onClose}
              aria-label={`Collapse ${l.name}'s bio`}
              className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full bg-white text-ink shadow-sm transition-transform hover:scale-105"
            >
              <Icon name="close_fullscreen" size={22} />
            </button>
          </div>
          <div data-bio-content className="flex flex-col gap-5 p-6 md:p-8 lg:p-9">
            <div className="flex items-start justify-between gap-6">
              <div className="flex flex-col gap-1.5">
                <h3
                  id={headingId}
                  data-bio-heading
                  tabIndex={-1}
                  className="text-[28px] font-bold leading-[1.15] text-ink outline-none md:text-[32px] lg:text-[36px]"
                >
                  {l.name}
                </h3>
                <p className="text-[16px] font-medium leading-[1.45] text-muted-surface lg:text-[18px]">
                  {titleLines(l).map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              </div>
              {count > 1 && (
                <div className="flex shrink-0 gap-2">
                  {([-1, 1] as const).map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => onStep(d)}
                      aria-label={d < 0 ? "Previous leader" : "Next leader"}
                      className="inline-flex size-10 items-center justify-center rounded-control border border-line bg-white text-ink hover:bg-surface"
                    >
                      <Icon name={d < 0 ? "chevron_left" : "chevron_right"} size={22} />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <p className="max-w-[760px] text-[16px] leading-[1.65] text-ink lg:text-[17px]">{l.bio}</p>
            <div className="pt-1">
              <TextLink href={null} variant="external" size={14} iconBefore>
                LinkedIn profile<span className="sr-only">: {l.name}</span>
              </TextLink>
            </div>
          </div>
        </section>
      </li>
    );
  }

  return (
    <li ref={ref} style={style} className={label ? "flex flex-col" : "flex gap-4 md:flex-col md:gap-0"}>
      {label && (
        <p className="mb-3 flex items-center gap-1.5 border-b border-line pb-2.5 text-[11px] font-semibold uppercase leading-[1.2] tracking-[0.04em] text-muted lg:mb-4">
          <Icon name="location_on" size={16} />
          {label}
        </p>
      )}
      <div className={label ? "flex gap-4 md:flex-col md:gap-0" : "contents"}>
        <div aria-hidden="true" className="h-[116px] w-24 shrink-0 rounded-control bg-line md:h-[300px] md:w-full lg:h-[340px]" />
        <div className="flex min-w-0 flex-1 flex-col gap-1 md:pt-5">
          <h3 className="text-[17px] font-semibold leading-[1.3] text-ink md:text-[20px]">{l.name}</h3>
          <p className="text-[14px] font-medium leading-[1.45] text-muted md:text-[15px]">
            {titleLines(l).map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </p>
          {showSummary && <p className="line-clamp-3 text-[14px] leading-[1.5] text-ink md:text-[15px]">{l.bio}</p>}
          <div className="pt-2 md:pt-3">
            <button
              type="button"
              data-bio-trigger
              aria-expanded={false}
              onClick={onOpen}
              className={`group inline-flex items-center gap-1.5 text-[14px] font-medium leading-5 text-ink md:text-[15px] ${HIT}`}
            >
              <span className="group-hover:underline group-hover:underline-offset-4">Read full bio</span>
              <span className="sr-only">: {l.name}</span>
              <Icon name="arrow_forward" size={16} className="transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </div>
    </li>
  );
}
