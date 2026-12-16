"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { TextLink } from "@/components/ui/TextLink";
import { HIT } from "@/components/ui/type";
import type { Leader } from "@/data/site/leaders";

/**
 * Leader cards that expand in the grid (Our leadership "Leaders" 1918:187, Japan 1918:397; card 1915:21713, mobile card
 * 1920:21905; expanded card: "Leader bio · expands in the grid" frames on the wireframe).
 * Card: a 340px-tall photo (r8), SemiBold 20 name, Medium 15 muted role, an optional Regular 15 short bio clamped to
 * three lines, then "Read full bio →". Mobile: a horizontal card, 96 x 116 photo beside the text.
 *
 * "Read full bio" turns the card into a 2-column x 2-row block, always against the left or the right edge of its grid
 * (left for cards in the left half, right for the right half), on that card's row. Every block is the same size. While
 * one is open, the rest of that group drop to compact cards (shorter photos) and fill the other cells row by row, so the
 * block and its neighbours fit in one screen. Stepping with prev / next keeps the block where it is until the person
 * sits on the other side or on another row. Text glides between positions (FLIP, 700ms ease-in-out); photos fade in
 * where they land rather than moving. The open block: a 16:9 photo, then the name, role, bio, LinkedIn and prev / next.
 * From 1024 the Independent Chair and the Co-founders share one 3-column grid while open: Brett opens over columns
 * 1-2 with the Co-founders stacked in column 3; a Co-founder opens over columns 2-3.
 * Below 1024 the block is full width on two columns, and on one column the card simply grows in place.
 * Escape or collapse closes it and focus returns to the card's link.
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

type Open = { g: number; i: number };
type Pos = { col: number; row: number };

const LG = "(min-width: 1024px)";
/** Glide timing: long and symmetrical so the reflow reads as deliberate */
const MOVE_MS = 700;
const EASE = "cubic-bezier(0.65, 0, 0.35, 1)";
/** Photo and content fades: a soft ease-out */
const FADE_MS = 520;
const SOFT = "cubic-bezier(0.33, 1, 0.68, 1)";

/** The open card as a 2 x 2 block at column `start` on its own row (and the next); the rest fill the free cells in order */
function place(n: number, cols: number, open: number, start: number): Pos[] {
  const r = Math.floor(open / cols);
  const taken = (row: number, col: number) => row >= r && row <= r + 1 && col >= start && col <= start + 1;
  const out: Pos[] = [];
  let cell = 0;
  for (let k = 0; k < n; k++) {
    if (k === open) {
      out.push({ col: start, row: r });
      continue;
    }
    while (taken(Math.floor(cell / cols), cell % cols)) cell++;
    out.push({ col: cell % cols, row: Math.floor(cell / cols) });
    cell++;
  }
  return out;
}

const area = (p: Pos, block: boolean, rowOffset = 0): CSSProperties => ({
  gridColumn: block ? `${p.col + 1} / span 2` : `${p.col + 1}`,
  gridRow: block ? `${p.row + 1 + rowOffset} / span 2` : `${p.row + 1 + rowOffset}`,
});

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
  const [open, setOpen] = useState<Open | null>(null);
  /** Columns of the open card's grid, measured (2 at md, 4 or 5 from lg, 1 on mobile) */
  const [cols, setCols] = useState(1);
  const [isLg, setIsLg] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const lists = useRef(new Map<number, HTMLUListElement>());
  const snapshot = useRef<{ rects: Map<string, DOMRect>; to: string | null; block: DOMRect | null } | null>(null);
  const focusAfter = useRef<{ key: string; target: "card" | "panel" } | null>(null);

  useEffect(() => {
    const m = window.matchMedia(LG);
    const f = () => setIsLg(m.matches);
    f();
    m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);

  const merged = Boolean(isLg && open && open.g < sharedRow);

  const measureCols = (g: number) => {
    const ul = lists.current.get(g);
    if (!ul) return 1;
    return getComputedStyle(ul).gridTemplateColumns.split(" ").filter(Boolean).length;
  };

  /** Records where everything is, then switches the open card (the layout effect plays the glide) */
  const go = useCallback(
    (next: Open | null) => {
      const rects = new Map<string, DOMRect>();
      root.current?.querySelectorAll<HTMLElement>("[data-flip-key]").forEach((el) => rects.set(el.dataset.flipKey!, el.getBoundingClientRect()));
      const from = open ? `${open.g}-${open.i}` : null;
      const to = next ? `${next.g}-${next.i}` : null;
      snapshot.current = { rects, to, block: from ? (rects.get(`li:${from}`) ?? null) : null };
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

  // Keep the placement right when the window crosses a breakpoint
  useEffect(() => {
    if (!open) return;
    const ul = lists.current.get(open.g);
    if (!ul) return;
    const ro = new ResizeObserver(() => setCols(measureCols(open.g)));
    ro.observe(ul);
    return () => ro.disconnect();
  }, [open]);

  // Motion: text and headings glide to their new cells (FLIP); photos never move or stretch, they fade in where they
  // land. A fresh block unfolds from its card with a clip; stepping to the next person keeps the block still (or slides
  // it, same size, to its new row / side) and fades the new content in.
  useLayoutEffect(() => {
    const snap = snapshot.current;
    snapshot.current = null;
    const scope = root.current;
    const f = focusAfter.current;
    focusAfter.current = null;
    if (f && scope) {
      const li = scope.querySelector<HTMLElement>(`[data-flip-key="li:${f.key}"]`);
      if (f.target === "panel" && li) {
        li.querySelector<HTMLElement>("[data-bio-heading]")?.focus({ preventScroll: true });
        // Measured before any animation starts (a running transform would skew the rect)
        const r = li.getBoundingClientRect();
        if (r.top < 80 || r.bottom > window.innerHeight) li.scrollIntoView({ block: "start", behavior: "smooth" });
      } else li?.querySelector<HTMLElement>("[data-bio-trigger]")?.focus({ preventScroll: true });
    }
    if (snap && scope && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const fade = (el: HTMLElement, delay: number, rise = 0) =>
        el.animate([{ opacity: 0, transform: `translateY(${rise}px)` }, { opacity: 1, transform: "none" }], {
          duration: FADE_MS,
          delay,
          easing: SOFT,
          fill: "backwards",
        });
      scope.querySelectorAll<HTMLElement>("[data-flip-key]").forEach((el) => {
        const key = el.dataset.flipKey!;
        const first = snap.rects.get(key);
        const last = el.getBoundingClientRect();
        if (key.startsWith("li:")) {
          if (key !== `li:${snap.to}`) return;
          if (snap.block) {
            const dx = snap.block.left - last.left;
            const dy = snap.block.top - last.top;
            if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5)
              el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], { duration: MOVE_MS, easing: EASE });
          } else if (first) {
            const t = Math.max(0, first.top - last.top);
            const l = Math.max(0, first.left - last.left);
            const r = Math.max(0, last.right - first.right);
            const b = Math.max(0, last.bottom - first.bottom);
            el.animate(
              [{ clipPath: `inset(${t}px ${r}px ${b}px ${l}px round 12px)` }, { clipPath: "inset(0px 0px 0px 0px round 12px)" }],
              { duration: MOVE_MS, easing: EASE },
            );
          }
          const content = el.querySelector<HTMLElement>("[data-bio-content]");
          if (content) fade(content, snap.block ? 120 : MOVE_MS * 0.4, 8);
          return;
        }
        if (key.endsWith(":photo")) {
          const same = first && Math.abs(first.left - last.left) < 0.5 && Math.abs(first.top - last.top) < 0.5 && Math.abs(first.width - last.width) < 0.5 && Math.abs(first.height - last.height) < 0.5;
          if (!same) fade(el, 100);
          return;
        }
        if (!first) {
          fade(el, MOVE_MS * 0.4, 8);
          return;
        }
        const dx = first.left - last.left;
        const dy = first.top - last.top;
        if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return;
        el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], { duration: MOVE_MS, easing: EASE });
      });
    }
  }, [open, cols, merged]);

  /** Prev / next runs through the shared row as one list, and through each other group on its own */
  const step = (g: number, i: number, d: 1 | -1) => {
    if (g < sharedRow) {
      const flat = groups.slice(0, sharedRow).flatMap((gr, gi) => gr.leaders.map((_, li) => ({ g: gi, i: li })));
      const at = flat.findIndex((x) => x.g === g && x.i === i);
      go(flat[(at + d + flat.length) % flat.length]);
    } else {
      const n = groups[g].leaders.length;
      go({ g, i: (i + d + n) % n });
    }
  };
  const stepCount = (g: number) =>
    g < sharedRow ? groups.slice(0, sharedRow).reduce((a, gr) => a + gr.leaders.length, 0) : groups[g].leaders.length;

  const renderCard = (g: number, i: number, l: Leader, opts: { label?: string; style?: CSSProperties; compact?: boolean; eyebrow?: string }) => {
    const key = `${g}-${i}`;
    const expanded = open?.g === g && open?.i === i;
    return (
      <LeaderCard
        key={key}
        flipKey={key}
        leader={l}
        showSummary={showSummary}
        label={opts.label}
        expanded={expanded}
        compact={Boolean(opts.compact)}
        style={opts.style}
        onOpen={() => go({ g, i })}
        onClose={() => go(null)}
        onStep={(d) => step(g, i, d)}
        count={stepCount(g)}
      />
    );
  };

  const list = (g: LeaderCardGroup, gi: number, className: string) => {
    const here = open?.g === gi && !merged;
    let pos: Pos[] | null = null;
    if (here && open && cols >= 2) {
      const col = open.i % cols;
      const start = cols === 2 ? 0 : col < cols / 2 ? 0 : cols - 2;
      pos = place(g.leaders.length, cols, open.i, start);
    }
    return (
      <ul
        role="list"
        ref={(el) => {
          if (el) lists.current.set(gi, el);
          else lists.current.delete(gi);
        }}
        className={`grid ${className}`}
      >
        {g.leaders.map((l, i) =>
          renderCard(gi, i, l, {
            label: g.cardLabels?.[i],
            style: pos ? area(pos[i], open?.i === i) : undefined,
            compact: here && isLg,
          }),
        )}
      </ul>
    );
  };

  const shared = groups.slice(0, sharedRow);
  const rest = groups.slice(sharedRow);
  const heading = (title: string, key: number, style?: CSSProperties) => (
    <h2 data-flip-key={`heading:${key}`} style={style} className="text-[20px] font-semibold leading-[1.3] text-ink lg:text-[22px]">
      {title}
    </h2>
  );

  // The shared row while one of its cards is open (from 1024): one 3-column grid with the headings on row 1
  let sharedOpen: React.ReactNode = null;
  if (merged && open) {
    const flat = shared.flatMap((gr, gi) => gr.leaders.map((l, i) => ({ g: gi, i, l })));
    const at = flat.findIndex((x) => x.g === open.g && x.i === open.i);
    const start = open.g === 0 ? 0 : 1;
    const pos = place(flat.length, 3, at, start);
    sharedOpen = (
      <div className="grid grid-cols-3 gap-x-6 gap-y-6">
        {shared.map((gr, gi) =>
          gr.title ? heading(gr.title, gi, { gridRow: 1, gridColumn: gi === open.g ? `${start + 1} / span 2` : start === 0 ? "3" : "1" }) : null,
        )}
        <ul role="list" className="contents">
          {flat.map((x, k) => renderCard(x.g, x.i, x.l, { style: area(pos[k], k === at, 1), compact: true }))}
        </ul>
      </div>
    );
  }

  return (
    <Section className={`pb-12 md:pb-16 lg:pb-20 ${className || "pt-2"}`} containerClassName="flex flex-col gap-12 lg:gap-14">
      <div ref={root} className="contents">
        {shared.length > 0 &&
          (sharedOpen ?? (
            <div className="flex flex-col gap-12 lg:grid lg:grid-cols-3 lg:gap-6">
              {shared.map((g, gi) => (
                <div key={g.title} className="flex flex-col gap-4 lg:gap-5" style={{ gridColumn: `span ${g.leaders.length}` }}>
                  {g.title && heading(g.title, gi)}
                  {list(g, gi, `gap-6 md:grid-cols-2 lg:gap-6 ${g.leaders.length > 1 ? "lg:grid-cols-2" : "lg:grid-cols-1"}`)}
                </div>
              ))}
            </div>
          ))}
        {rest.map((g, ri) => (
          <div key={g.title ?? ri} className="flex flex-col gap-4 lg:gap-5">
            {g.title && heading(g.title, sharedRow + ri)}
            {list(
              g,
              sharedRow + ri,
              `gap-6 md:grid-cols-2 md:gap-x-6 md:gap-y-10 lg:gap-x-6 lg:gap-y-12 ${g.columns === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"}`,
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}

function titleLines(l: Leader) {
  return Array.isArray(l.title) ? l.title : [l.title];
}

function LeaderCard({
  flipKey,
  leader: l,
  showSummary,
  label,
  expanded,
  compact,
  style,
  onOpen,
  onClose,
  onStep,
  count,
}: {
  flipKey: string;
  leader: Leader;
  showSummary: boolean;
  label?: string;
  expanded: boolean;
  /** From 1024 while another card in the group is open: a shorter photo that stretches to fill its row */
  compact: boolean;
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
        data-flip-key={`li:${flipKey}`}
        style={style}
        className="relative z-[1] flex scroll-mt-24 flex-col overflow-hidden rounded-card bg-surface lg:min-h-[700px]"
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.stopPropagation();
            onClose();
          }
        }}
      >
        {/* Photo first (16:9 like the compact cards beside it, capped so the block fits a screen), then the text */}
        <section aria-labelledby={headingId} className="flex flex-1 flex-col">
          <div data-flip-key={`${flipKey}:photo`} aria-hidden="true" className="aspect-video max-h-[300px] w-full shrink-0 bg-line" />
          <div data-bio-content className="relative flex flex-1 flex-col gap-4 p-6 md:p-8 lg:px-8 lg:pb-7 lg:pt-7">
            <button
              type="button"
              onClick={onClose}
              aria-label={`Collapse ${l.name}'s bio`}
              className="absolute right-4 top-4 inline-flex size-10 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:bg-surface lg:right-5 lg:top-5"
            >
              <Icon name="close_fullscreen" size={20} />
            </button>
            {label && (
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase leading-[1.2] tracking-[0.04em] text-muted-surface">
                <Icon name="location_on" size={16} />
                {label}
              </p>
            )}
            <div className="flex flex-col gap-1.5 pr-12">
              <h3
                id={headingId}
                data-bio-heading
                tabIndex={-1}
                className="text-[26px] font-bold leading-[1.15] text-ink outline-none md:text-[30px] lg:text-[30px]"
              >
                {l.name}
              </h3>
              <p className="text-[15px] font-medium leading-[1.45] text-muted-surface md:text-[16px]">
                {titleLines(l).map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </div>
            <p className="text-[15px] leading-[1.65] text-ink md:text-[16px]">{l.bio}</p>
            <div className="mt-auto flex items-center justify-between gap-4 pt-2">
              <TextLink href={null} variant="external" size={14} iconBefore>
                LinkedIn profile<span className="sr-only">: {l.name}</span>
              </TextLink>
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
          </div>
        </section>
      </li>
    );
  }

  const photo = compact
    ? "h-[116px] w-24 md:h-[300px] md:w-full lg:aspect-video lg:h-auto lg:flex-1"
    : "h-[116px] w-24 md:h-[300px] md:w-full lg:h-[340px]";
  return (
    <li data-flip-key={`li:${flipKey}`} style={style} className={label ? "flex flex-col" : "flex gap-4 md:flex-col md:gap-0"}>
      {label && (
        <p
          data-flip-key={`${flipKey}:label`}
          className="mb-3 flex items-center gap-1.5 border-b border-line pb-2.5 text-[11px] font-semibold uppercase leading-[1.2] tracking-[0.04em] text-muted lg:mb-4"
        >
          <Icon name="location_on" size={16} />
          {label}
        </p>
      )}
      <div className={label ? `flex gap-4 md:flex-col md:gap-0 ${compact ? "lg:flex-1" : ""}` : "contents"}>
        <div data-flip-key={`${flipKey}:photo`} aria-hidden="true" className={`shrink-0 rounded-control bg-line ${photo}`} />
        <div data-flip-key={`${flipKey}:text`} className={`flex min-w-0 flex-1 flex-col gap-1 md:pt-5 ${compact ? "lg:flex-none lg:pt-4" : ""}`}>
          <h3 className="text-[17px] font-semibold leading-[1.3] text-ink md:text-[20px]">{l.name}</h3>
          <p className="text-[14px] font-medium leading-[1.45] text-muted md:text-[15px]">
            {titleLines(l).map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </p>
          {showSummary && !compact && <p className="line-clamp-3 text-[14px] leading-[1.5] text-ink md:text-[15px]">{l.bio}</p>}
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
