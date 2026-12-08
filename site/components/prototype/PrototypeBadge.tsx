"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { PAGES } from "@/config/site";
import { designNotesFor } from "@/data/site/designNotes";

/** Direct links so the client can jump to any state without producing it themselves. */
const STATES: { n: number; label: string; href: string }[] = [
  { n: 1, label: "First visit", href: "/properties" },
  { n: 2, label: "All filters panel", href: "/properties/search?pref=kanagawa,tokyo&type=logistics,office&min=5000&max=20000&avail=12m&panel=all" },
  { n: 3, label: "Results", href: "/properties/search" },
  { n: 4, label: "Results with filters applied", href: "/properties/search?pref=kanagawa,tokyo&type=logistics,office&min=5000&max=20000&avail=12m" },
  { n: 5, label: "Results scrolled (loading more)", href: "/properties/search?pref=kanagawa&demo=scrolled" },
  { n: 6, label: "No results", href: "/properties/search?q=aomori&type=office&min=20000" },
];

const MAP_LINKS: { label: string; href: string; icon: string; mobileOnly?: boolean }[] = [
  { label: "Map view with card carousel", href: "/properties/search?pref=kanagawa&view=map", icon: "map", mobileOnly: true },
];

const PANELS: { label: string; href: string }[] = [
  { label: "Location", href: "/properties/search?panel=location" },
  { label: "Property type", href: "/properties/search?type=logistics,office&panel=type" },
  { label: "Size", href: "/properties/search?min=5000&max=20000&panel=size" },
  { label: "Availability", href: "/properties/search?avail=now&panel=avail" },
];

export function PrototypeBadge() {
  const [open, setOpen] = useState(false);
  const pathnameForTab = usePathname();
  const [tab, setTab] = useState<"pages" | "search">("pages");
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const notes = designNotesFor(pathname);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const link = "flex min-h-10 items-center gap-3 rounded-btn px-2 text-sm hover:bg-surface focus-inset";

  return (
    <div
      ref={wrapRef}
      data-prototype-badge
      // mr: stays put while a nav layer hides a classic scrollbar (--sb, see useScrollLock)
      className="fixed bottom-4 right-4 z-40 mr-[var(--sb,0px)] flex flex-col items-end [[data-mobile-map]_&]:bottom-[132px]"
    >
      {open && (
        <div
          id="prototype-panel"
          role="dialog"
          aria-label="Prototype"
          className="anim-pop mb-3 w-[min(340px,calc(var(--full-w)-32px))] overflow-hidden rounded-card border border-line bg-white shadow-panel"
        >
          <div className="max-h-[min(700px,calc(var(--full-h)-120px))] overflow-y-auto p-4">
            <p className="text-[13px] leading-relaxed text-muted">
              This is a wireframe prototype. Content and imagery are placeholder, figures are indicative, and the map is simulated.
            </p>

            {/* Wireframe notes for the design stage on this route (data/site/designNotes.ts); left out when there are none */}
            {notes.length > 0 && (
              <details open className="group mt-3 rounded-btn border border-line">
                <summary className="flex min-h-10 cursor-pointer list-none items-center gap-2 px-3 text-[13px] font-medium text-ink focus-inset [&::-webkit-details-marker]:hidden">
                  <Icon name="edit_note" size={18} className="text-muted" />
                  <span className="flex-1">Design notes for this page</span>
                  <Icon name="expand_more" size={18} className="text-muted transition-transform group-open:rotate-180" />
                </summary>
                <ul className="flex list-disc flex-col gap-1.5 pb-3 pl-8 pr-3 text-[13px] leading-relaxed text-muted-surface">
                  {notes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </details>
            )}

            <div role="tablist" aria-label="Prototype links" className="mt-3 grid grid-cols-2 gap-1 rounded-btn bg-surface p-1">
              {(
                [
                  ["pages", "Site pages"],
                  ["search", "Property search"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={tab === id}
                  onClick={() => setTab(id)}
                  className={`h-9 rounded-[4px] text-[13px] font-medium ${tab === id ? "bg-white shadow-sm" : "text-muted-surface hover:text-ink"}`}
                >
                  {label}
                </button>
              ))}
            </div>

            {tab === "pages" ? (
              <div role="tabpanel" aria-label="Site pages">
                {Array.from(new Set(PAGES.map((p) => p.group))).map((g) => (
                  <div key={g}>
                    <h2 className="mt-4 px-2 text-xs font-semibold uppercase tracking-wide text-muted">{g}</h2>
                    <ul className="mt-1">
                      {PAGES.filter((p) => p.group === g).map((p) => (
                        <li key={p.href}>
                          <Link
                            href={p.href}
                            onClick={() => setOpen(false)}
                            aria-current={pathname === p.href ? "page" : undefined}
                            className={`${link} aria-[current=page]:font-medium`}
                          >
                            <Icon name={pathname === p.href ? "radio_button_checked" : "description"} size={18} className="text-muted" />
                            {p.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <div role="tabpanel" aria-label="Property search">
                <h2 className="mt-4 px-2 text-xs font-semibold uppercase tracking-wide text-muted">Jump to a state</h2>
                <ul className="mt-1">
                  {STATES.map((s) => (
                    <li key={s.n}>
                      <Link href={s.href} onClick={() => setOpen(false)} className={link}>
                        <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-surface text-xs font-medium tabular-nums">{s.n}</span>
                        {s.label}
                      </Link>
                    </li>
                  ))}
                </ul>

                <h2 className="mt-4 px-2 text-xs font-semibold uppercase tracking-wide text-muted">Filter panels</h2>
                <ul className="mt-1 grid grid-cols-2 gap-x-2">
                  {PANELS.map((p) => (
                    <li key={p.label}>
                      <Link href={p.href} onClick={() => setOpen(false)} className={link}>
                        <Icon name="tune" size={18} className="text-muted" />
                        {p.label}
                      </Link>
                    </li>
                  ))}
                </ul>

                <h2 className="mt-4 px-2 text-xs font-semibold uppercase tracking-wide text-muted">Map</h2>
                <ul className="mt-1">
                  {MAP_LINKS.filter((m) => !m.mobileOnly).map((m) => (
                    <li key={m.label}>
                      <Link href={m.href} onClick={() => setOpen(false)} className={link}>
                        <Icon name={m.icon} size={18} className="text-muted" />
                        {m.label}
                      </Link>
                    </li>
                  ))}
                  {MAP_LINKS.filter((m) => m.mobileOnly).map((m) => (
                    <li key={m.label} className="lg:hidden">
                      <Link href={m.href} onClick={() => setOpen(false)} className={link}>
                        <Icon name={m.icon} size={18} className="text-muted" />
                        {m.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="prototype-panel"
        onClick={() => {
          if (!open) setTab(pathnameForTab?.startsWith("/properties") ? "search" : "pages");
          setOpen((o) => !o);
        }}
        className="inline-flex h-10 items-center gap-2 rounded-full bg-ink pl-3 pr-4 text-[13px] font-medium text-white shadow-panel"
      >
        <Icon name={open ? "close" : "science"} size={18} />
        Prototype
        {/* A small dot when this page has design notes */}
        {!open && notes.length > 0 && (
          <>
            <span aria-hidden="true" className="-mr-1 size-2 rounded-full bg-white" />
            <span className="sr-only">(design notes for this page)</span>
          </>
        )}
      </button>
    </div>
  );
}
