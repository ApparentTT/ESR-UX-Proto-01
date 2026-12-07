"use client";

import { useId, useState } from "react";
import { Section } from "@/components/ui/Section";
import { SmartLink } from "@/components/ui/SmartLink";
import { Icon } from "@/components/ui/Icon";
import { PAD } from "@/components/ui/type";
import type { DocumentGroup } from "@/components/sections/listings/DocumentList";

/**
 * "Documents" on the Documentation page (Figma 2187:29785 / 2187:30350; mobile 2187:29358): Medium 40 heading and
 * muted 18 sub, then the document categories as an accordion: each category a muted 13 label row with + / − on the
 * right between line rules; open, it lists its documents as divider-separated whole-row links (name, "PDF" and a
 * download icon, inert: the files are not in the prototype), the same rows as DocumentList. The first category is
 * open, as drawn; categories toggle independently. A muted 12 disclaimer closes the section.
 */
export function DocumentCategories({
  id,
  title,
  sub,
  groups,
  disclaimer,
  format = "PDF",
}: {
  id: string;
  title: string;
  sub?: string;
  groups: DocumentGroup[];
  disclaimer?: string;
  format?: string;
}) {
  const base = useId();
  const [open, setOpen] = useState<number[]>([0]);
  const toggle = (i: number) => setOpen((cur) => (cur.includes(i) ? cur.filter((v) => v !== i) : [...cur, i]));
  return (
    <Section id={id} aria-labelledby={`${id}-title`} className={PAD.data} containerClassName="flex flex-col gap-6 lg:gap-8">
      <div className="flex flex-col gap-2.5">
        <h2 id={`${id}-title`} className="text-[24px] font-medium leading-[1.2] text-ink lg:text-[28px]">
          {title}
        </h2>
        {sub && <p className="text-[16px] leading-[1.45] text-muted lg:text-[18px]">{sub}</p>}
      </div>
      <div>
        {groups.map((g, i) => {
          const isOpen = open.includes(i);
          const btnId = `${base}-b${i}`;
          const panelId = `${base}-p${i}`;
          return (
            <div key={i} className="border-b border-line">
              <h3>
                <button
                  id={btnId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(i)}
                  className="focus-inset flex min-h-[54px] w-full items-center gap-4 py-3 text-left text-[13px] leading-[1.45] text-muted hover:text-ink"
                >
                  <span className="flex-1">{g.label}</span>
                  <Icon name={isOpen ? "remove" : "add"} size={20} className="text-ink" />
                </button>
              </h3>
              <ul id={panelId} role="region" aria-labelledby={btnId} hidden={!isOpen} className="anim-fade border-t border-line">
                {g.documents.map((d, j) => (
                  <li key={j} className={j > 0 ? "border-t border-line" : undefined}>
                    <SmartLink
                      href={d.href}
                      aria-label={`Download ${d.name} ${format}`}
                      className="group focus-inset flex min-h-14 items-center gap-3 py-4 transition-colors hover:bg-surface"
                    >
                      <span className="flex-1 text-[15px] leading-[1.45] text-ink underline-offset-4 group-hover:underline lg:text-[16px]">{d.name}</span>{" "}
                      <span className="shrink-0 text-[12px] leading-[1.45] text-muted">{format}</span>{" "}
                      <Icon name="download" size={20} className="text-ink" />
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
      {disclaimer && <p className="text-[12px] leading-[1.5] text-muted">{disclaimer}</p>}
    </Section>
  );
}
