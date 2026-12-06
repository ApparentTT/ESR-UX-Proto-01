"use client";

import { useEffect, useId, useRef } from "react";
import { Icon } from "@/components/ui/Icon";
import { SmartLink } from "@/components/ui/SmartLink";
import { ACTION_BUTTON } from "./actionStyles";
import { PANEL_ITEM, usePopover } from "./usePopover";

/**
 * The property's downloads. The files are not part of the prototype, so each is an inert link (the "not part of the
 * prototype" notice). Screen readers hear the file type and the property after each name.
 */

export type DownloadsMenuCopy = { groups: { label: string; files: string[] }[]; meta: string; zip: string };

/**
 * "Downloads" dropdown beside Enquire now (1674:15985; open 1507:59421): an outline button (white, ink border,
 * radius 6, Medium 15, download icon + chevron) that opens a white panel (radius 12, shadow) with the groups
 * ("Brochures", "Floor plans": muted 13 labels), each file a row with its name (16) over "PDF · [X] MB" (muted
 * 13) and a download icon, line rules between groups, then "Download all as a zip" (folder_zip). Disclosure
 * pattern (usePopover): opening focuses the first file; Escape, a click outside and tabbing away close it, Up /
 * Down / Home / End move between rows. Full width at 390, the panel under the button.
 */
export function DownloadsDropdown({ label, menu, property }: { label: string; menu: DownloadsMenuCopy; property: string }) {
  const { open, toggle, close, wrapRef, buttonRef, onPanelKeyDown } = usePopover();
  const panelId = useId();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) panelRef.current?.querySelector<HTMLElement>("[data-popover-item]")?.focus();
  }, [open]);

  return (
    <div ref={wrapRef} className="relative w-full md:w-auto">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={toggle}
        className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-btn border border-ink bg-white px-5 py-3.5 text-[15px] font-medium leading-[1.45] text-ink transition-colors hover:bg-surface aria-expanded:bg-surface md:w-auto"
      >
        <Icon name="download" size={18} />
        {label}
        <Icon name="keyboard_arrow_down" size={18} className={`transition-transform motion-reduce:transition-none ${open ? "rotate-180" : ""}`} />
      </button>
      <div
        ref={panelRef}
        id={panelId}
        role="group"
        aria-label={`${label}: ${property}`}
        hidden={!open}
        onKeyDown={onPanelKeyDown}
        className="anim-pop absolute left-0 top-full z-30 mt-2 w-[min(400px,calc(var(--full-w)-48px))] rounded-card border border-line bg-white py-2 shadow-panel"
      >
        {menu.groups.map((g, gi) => (
          <div key={g.label} className={gi > 0 ? "mt-1 border-t border-line pt-1" : ""}>
            <p className="px-[18px] pb-1 pt-3 text-[13px] leading-[1.5] text-muted">{g.label}</p>
            <ul>
              {g.files.map((f) => (
                <li key={f}>
                  <SmartLink href={null} data-popover-item onClick={() => close(true)} className="focus-inset flex min-h-14 items-center gap-3 px-[18px] py-2.5 text-left hover:bg-surface">
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="text-[16px] leading-[1.45] text-ink">
                        {f}
                        <span className="sr-only">, {property}</span>
                      </span>
                      <span className="text-[13px] leading-[1.45] text-muted">{menu.meta}</span>
                    </span>
                    <Icon name="download" size={20} className="text-ink" />
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="mt-1 border-t border-line pt-1">
          <SmartLink href={null} data-popover-item onClick={() => close(true)} className="focus-inset flex min-h-12 items-center gap-3 px-[18px] py-2.5 text-[15px] font-medium leading-[1.45] text-ink hover:bg-surface">
            <span className="min-w-0 flex-1">
              {menu.zip}
              <span className="sr-only">, {property}</span>
            </span>
            <Icon name="folder_zip" size={20} />
          </SmartLink>
        </div>
      </div>
    </div>
  );
}

/** The sticky bar's compact text-and-icon links (768+, from 1280 where they fit beside the property name). */
export function DownloadLinks({ files, property }: { files: string[]; property: string }) {
  return (
    <>
      {files.map((f) => (
        <SmartLink key={f} href={null} className={ACTION_BUTTON.compact}>
          <Icon name="download" size={18} />
          {f}
          <span className="sr-only"> (PDF), {property}</span>
        </SmartLink>
      ))}
    </>
  );
}

/**
 * "Downloads" in the sticky bar where the three do not fit side by side: an icon button below 768 (or a compact
 * text button, `compact`) that opens a small sheet above or below it, headed "Downloads", listing the three files.
 * Disclosure pattern (usePopover): opening focuses the first file; Escape, a click outside and tabbing away close
 * it, Up / Down / Home / End move between files, and choosing one closes it and returns focus to the button.
 */
export function DownloadsMenu({
  label,
  files,
  property,
  compact = false,
  panelClassName,
}: {
  label: string;
  files: string[];
  property: string;
  compact?: boolean;
  /** Panel position: above the button in the bottom bar, below it in the top bar */
  panelClassName: string;
}) {
  const { open, toggle, close, wrapRef, buttonRef, onPanelKeyDown } = usePopover();
  const panelId = useId();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) panelRef.current?.querySelector<HTMLElement>("[data-popover-item]")?.focus();
  }, [open]);

  return (
    <div ref={wrapRef} className="relative shrink-0">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={toggle}
        className={compact ? ACTION_BUTTON.compact : ACTION_BUTTON.icon}
      >
        <Icon name="download" size={compact ? 18 : 20} />
        <span className={compact ? undefined : "sr-only"}>{label}</span>
        {compact && <Icon name="keyboard_arrow_down" size={18} className={`text-muted transition-transform motion-reduce:transition-none ${open ? "rotate-180" : ""}`} />}
      </button>
      <div
        ref={panelRef}
        id={panelId}
        role="group"
        aria-labelledby={`${panelId}-h`}
        hidden={!open}
        onKeyDown={onPanelKeyDown}
        className={`anim-pop absolute z-30 w-[min(300px,calc(var(--full-w)-48px))] rounded-control border border-line bg-white p-1.5 shadow-panel ${panelClassName}`}
      >
        <p id={`${panelId}-h`} className="px-3 pb-1 pt-2 text-[12px] font-medium leading-[1.5] text-muted">
          {label}
        </p>
        <ul>
          {files.map((f) => (
            <li key={f}>
              <SmartLink href={null} data-popover-item onClick={() => close(true)} className={PANEL_ITEM}>
                <span className="min-w-0 flex-1">
                  {f}
                  <span className="sr-only"> (PDF), {property}</span>
                </span>
                <span aria-hidden="true" className="text-[12px] text-muted">
                  PDF
                </span>
                <Icon name="download" size={18} />
              </SmartLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
