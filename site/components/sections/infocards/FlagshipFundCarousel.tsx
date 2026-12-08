"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/layout/Container";
import { SmartLink } from "@/components/ui/SmartLink";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { CircleArrow } from "@/components/ui/Carousel";
import { ScrollRow } from "@/components/sections/cards/ScrollRow";
import { PAD, T } from "@/components/ui/type";
import { pageScale } from "@/lib/pageScale";
import type { ProductTypeFunds } from "@/data/site/funds";

const PREV = "Previous product types";
const NEXT = "Next product types";

/**
 * INV §5 "Flagship funds by product type" as a carousel (client feedback round): the six product types in the
 * order of the product suite. Card styling is B29 FundCards (white, 1px line border, r12, 200px image, padding
 * 28, Medium 24 name, Bold 22 stats over 13px labels); the strategy line becomes the list of the type's funds
 * (each name a link, see data/site/funds.ts) and "View fund" becomes an outline "Enquire" button that goes to
 * the page's enquiry form (`enquiryId`). There is no stretched link, since each fund is its own link.
 * Row: 3 cards visible from 1024, ~2 at 768, ~1.2 at 390 (the next card peeks). The 32px circle arrows sit at
 * the right of the heading from 768 (under the row on mobile) and step one card; each greys out at its end.
 * Swipe and keyboard also work (ScrollRow keeps a focused card in view).
 */
export function FlagshipFundCarousel({
  title,
  sub,
  types,
  enquireLabel,
  enquiryId,
  id = "flagship-funds",
}: {
  title: string;
  sub?: string;
  types: ProductTypeFunds[];
  enquireLabel: string;
  enquiryId: string;
  id?: string;
}) {
  const headingId = `${id}-heading`;
  const sectionRef = useRef<HTMLElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const row = wrapRef.current?.querySelector("ul");
    if (!row) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = row.scrollWidth - row.clientWidth;
        const next = { start: row.scrollLeft <= 1, end: row.scrollLeft >= max - 1 };
        // An arrow about to be disabled would drop keyboard focus: hand it to the other (visible) arrow first.
        const active = document.activeElement;
        const label = active instanceof HTMLButtonElement && sectionRef.current?.contains(active) ? active.getAttribute("aria-label") : null;
        if ((label === NEXT && next.end) || (label === PREV && next.start)) {
          const others = sectionRef.current?.querySelectorAll<HTMLButtonElement>(`button[aria-label="${label === NEXT ? PREV : NEXT}"]`);
          Array.from(others ?? []).find((b) => b.offsetParent !== null)?.focus();
        }
        setEdges((cur) => (cur.start === next.start && cur.end === next.end ? cur : next));
      });
    };
    update();
    row.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(row);
    return () => {
      cancelAnimationFrame(frame);
      row.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const row = wrapRef.current?.querySelector("ul");
    const item = row?.querySelector("li");
    if (!row || !item) return;
    const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollBy({ left: dir * (item.getBoundingClientRect().width / pageScale() + gap), behavior: reduce ? "auto" : "smooth" });
  };

  // Rendered twice (beside the heading from 768, under the row on mobile); the hidden copy is display:none, so never focusable.
  const controls = (className: string) => (
    <div className={`-mr-1.5 shrink-0 justify-end ${className}`}>
      <CircleArrow dir="prev" onClick={() => step(-1)} disabled={edges.start} label={PREV} />
      <CircleArrow dir="next" onClick={() => step(1)} disabled={edges.end} label={NEXT} />
    </div>
  );

  return (
    <section ref={sectionRef} id={id} aria-labelledby={headingId} className={`bg-white ${PAD.data}`}>
      <Container className="flex flex-col gap-6 md:gap-8">
        <div className="flex items-end justify-between gap-6">
          <div className="flex max-w-[760px] flex-col gap-2.5">
            <h2 id={headingId} className={T.h40b}>
              {title}
            </h2>
            {sub && <p className="text-[16px] leading-[1.45] text-muted lg:text-[18px]">{sub}</p>}
          </div>
          {controls("hidden md:flex")}
        </div>

        <div ref={wrapRef}>
          <ScrollRow className="no-scrollbar -mx-6 -my-1 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 py-1 md:-mx-10 md:scroll-px-10 md:gap-6 md:px-10 lg:-mx-1 lg:scroll-px-1 lg:px-1">
            {types.map((t) => (
              <li
                key={t.name}
                className="flex w-[85%] max-w-[340px] shrink-0 snap-start flex-col overflow-hidden rounded-card border border-line bg-white transition-[border-color,box-shadow] duration-200 hover:border-[#D1D5DB] hover:shadow-[0_4px_16px_rgba(17,24,39,0.06)] md:w-[45%] md:max-w-none lg:w-[calc((100%-48px)/3)]"
              >
                <ImagePlaceholder className="h-[180px] w-full lg:h-[200px]" iconSize={40} />
                <div className="flex flex-1 flex-col gap-3 p-6 lg:p-7">
                  <h3 className="text-[22px] font-medium leading-[1.45] text-ink lg:text-[24px]">{t.name}</h3>
                  <ul role="list" aria-label={`${t.name}: funds`} className="flex flex-col">
                    {t.funds.map((f) => (
                      <li key={f.name} className="border-t border-line first:border-t-0">
                        {f.href === undefined ? (
                          <p className="py-1.5 text-[15px] leading-[1.45] text-muted">{f.name}</p>
                        ) : (
                          <SmartLink
                            href={f.href}
                            className="group/fund flex items-center justify-between gap-3 py-1.5 text-[15px] leading-[1.45] text-ink"
                          >
                            <span className="underline-offset-4 group-hover/fund:underline">{f.name}</span>
                            <Icon name="arrow_forward" size={16} className="shrink-0 text-muted transition-transform group-hover/fund:translate-x-0.5" />
                          </SmartLink>
                        )}
                      </li>
                    ))}
                  </ul>
                  <dl className="mt-auto flex flex-wrap gap-x-8 gap-y-3 py-2">
                    {t.stats.map((s) => (
                      <div key={s.label} className="flex flex-col-reverse gap-0.5">
                        <dt className="text-[13px] leading-[1.45] text-muted">{s.label}</dt>
                        <dd className="text-[22px] font-bold leading-[1.45] text-ink">{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <Button variant="outlineDark" href={`#${enquiryId}`} className="self-start">
                    {enquireLabel}
                    <span className="sr-only">: {t.name}</span>
                  </Button>
                </div>
              </li>
            ))}
          </ScrollRow>
        </div>
        {controls("-mb-1.5 -mt-2 flex md:hidden")}
      </Container>
    </section>
  );
}
