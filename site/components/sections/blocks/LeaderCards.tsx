"use client";

import { useEffect, useRef, useState } from "react";
import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { TextLink } from "@/components/ui/TextLink";
import { HIT } from "@/components/ui/type";
import { useScrollLock } from "@/components/layout/nav/parts";
import type { Leader } from "@/data/site/leaders";

/**
 * Leader cards with a bio drawer (Our leadership "Leaders" 1918:187, Japan 1918:397; card 1915:21713, mobile card
 * 1920:21905; drawer 1916:22725, mobile sheet 1920:22671).
 * Card: a 340px-tall photo (r8), SemiBold 20 name, Medium 15 muted role, an optional Regular 15 short bio clamped to
 * three lines, then "Read full bio →". Mobile: a horizontal card, 96 x 116 photo beside the text.
 * "Read full bio" opens a modal drawer on the right (432 wide, over a grey scrim) with the photo, Bold 28 name, Medium
 * 17 role, a rule, the full bio and an inert "LinkedIn profile"; below 768 it fills the screen. Escape, Close and a
 * click on the scrim close it and focus returns to the card's link.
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
  const [open, setOpen] = useState<Leader | null>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const openBio = (l: Leader, el: HTMLElement) => {
    returnFocus.current = el;
    setOpen(l);
  };

  const shared = groups.slice(0, sharedRow);
  const rest = groups.slice(sharedRow);
  const card = (l: Leader, i: number, label?: string) => (
    <LeaderCard key={`${l.name}-${i}`} leader={l} showSummary={showSummary} onOpen={openBio} label={label} />
  );

  return (
    <Section className={`pb-12 md:pb-16 lg:pb-20 ${className || "pt-2"}`} containerClassName="flex flex-col gap-12 lg:gap-14">
      {shared.length > 0 && (
        <div className="flex flex-col gap-12 lg:grid lg:grid-cols-3 lg:gap-6">
          {shared.map((g) => (
            <div key={g.title} className="flex flex-col gap-4 lg:gap-5" style={{ gridColumn: `span ${g.leaders.length}` }}>
              {g.title && <h2 className="text-[20px] font-semibold leading-[1.3] text-ink lg:text-[22px]">{g.title}</h2>}
              <ul role="list" className={`grid gap-6 md:grid-cols-2 lg:gap-6 ${g.leaders.length > 1 ? "lg:grid-cols-2" : "lg:grid-cols-1"}`}>
                {g.leaders.map((l, i) => card(l, i))}
              </ul>
            </div>
          ))}
        </div>
      )}
      {rest.map((g, gi) => (
        <div key={g.title ?? gi} className="flex flex-col gap-4 lg:gap-5">
          {g.title && <h2 className="text-[20px] font-semibold leading-[1.3] text-ink lg:text-[22px]">{g.title}</h2>}
          <ul
            role="list"
            className={`grid gap-6 md:grid-cols-2 md:gap-x-6 md:gap-y-10 lg:gap-x-6 lg:gap-y-12 ${g.columns === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}
          >
            {g.leaders.map((l, i) => card(l, i, g.cardLabels?.[i]))}
          </ul>
        </div>
      ))}
      <BioDrawer
        leader={open}
        onClose={() => {
          setOpen(null);
          returnFocus.current?.focus();
        }}
      />
    </Section>
  );
}

function titleLines(l: Leader) {
  return Array.isArray(l.title) ? l.title : [l.title];
}

function LeaderCard({
  leader: l,
  showSummary,
  onOpen,
  label,
}: {
  leader: Leader;
  showSummary: boolean;
  onOpen: (l: Leader, el: HTMLElement) => void;
  label?: string;
}) {
  return (
    <li className={label ? "flex flex-col" : "flex gap-4 md:flex-col md:gap-0"}>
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
              aria-haspopup="dialog"
              onClick={(e) => onOpen(l, e.currentTarget)}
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

/** Drawer motion: slides in from the right with a long ease-out, leaves faster with an ease-in (ms) */
const DRAWER_OUT_MS = 320;

function BioDrawer({ leader, onClose }: { leader: Leader | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  // The leader stays rendered while the drawer slides out, so the content doesn't vanish mid-animation
  const [shown, setShown] = useState<Leader | null>(leader);
  if (leader && leader !== shown) setShown(leader);
  useScrollLock(Boolean(leader));

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (leader) {
      if (!d.open) d.showModal();
      // Two frames so the closed styles paint first and the slide-in transition runs
      let raf2 = 0;
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => (d.dataset.state = "open"));
      });
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    }
    if (!d.open) return;
    d.dataset.state = "closing";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = window.setTimeout(() => {
      d.close();
      delete d.dataset.state;
      setShown(null);
    }, reduce ? 0 : DRAWER_OUT_MS);
    return () => window.clearTimeout(t);
  }, [leader]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="leader-bio-name"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={[
        "group fixed inset-0 m-0 ml-auto h-(--full-h) max-h-none w-full max-w-none bg-white p-0 text-ink md:w-[432px] min-[1441px]:w-[calc(var(--full-w)*0.75)]!",
        // Slide: off to the right until open; in over 560ms ease-out-quint, out over 320ms ease-in
        "translate-x-full transition-transform duration-[560ms] ease-[cubic-bezier(0.22,1,0.36,1)] data-[state=open]:translate-x-0 shadow-[4px_0_0_0_#fff]",
        "data-[state=closing]:duration-[320ms] data-[state=closing]:ease-[cubic-bezier(0.55,0,0.75,0.2)]",
        // Scrim: grey with a blur on the page behind, fading with the drawer
        "backdrop:bg-[#111827]/45 backdrop:backdrop-blur-[6px] backdrop:opacity-0 backdrop:transition-opacity backdrop:duration-[400ms] backdrop:ease-out data-[state=open]:backdrop:opacity-100 data-[state=closing]:backdrop:duration-[320ms]",
        "motion-reduce:transition-none motion-reduce:backdrop:transition-none",
      ].join(" ")}
    >
      {shown && (
        <div className="flex min-h-full flex-col opacity-0 transition-opacity duration-300 ease-out group-data-[state=open]:opacity-100 group-data-[state=open]:delay-150 motion-reduce:transition-none px-6 pb-10 pt-4 md:px-12 md:pt-8 min-[1441px]:px-16! min-[1441px]:pb-14! min-[1441px]:pt-10!">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="inline-flex size-10 min-[1441px]:size-11! items-center justify-center rounded-control border border-line bg-white text-ink hover:bg-surface"
            >
              <Icon name="close" size={22} />
            </button>
          </div>
          <div className="mt-6 flex flex-col gap-4 md:mt-5 md:flex-row md:items-center md:gap-6 min-[1441px]:mt-8! min-[1441px]:gap-8!">
            <div aria-hidden="true" className="h-[140px] w-[120px] min-[1441px]:h-[210px]! min-[1441px]:w-[180px]! shrink-0 rounded-control bg-line" />
            <div className="flex flex-col gap-1 min-[1441px]:gap-2!">
              <h2 id="leader-bio-name" className="text-[28px] font-bold leading-[1.2] text-ink min-[1441px]:text-[36px]!">
                {shown.name}
              </h2>
              <p className="text-[17px] font-medium leading-[1.45] text-muted min-[1441px]:text-[20px]!">
                {titleLines(shown).map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </div>
          </div>
          <hr className="my-6 border-line min-[1441px]:my-8!" />
          <p className="text-[16px] leading-[1.6] text-ink min-[1441px]:max-w-[760px]! min-[1441px]:text-[18px]!">{shown.bio}</p>
          <div className="pt-6 min-[1441px]:pt-8! min-[1441px]:[&_a]:text-[16px]!">
            <TextLink href={null} variant="external" size={14} iconBefore>
              LinkedIn profile<span className="sr-only">: {shown.name}</span>
            </TextLink>
          </div>
        </div>
      )}
    </dialog>
  );
}
