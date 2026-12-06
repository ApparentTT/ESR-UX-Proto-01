"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/layout/Container";
import { Breadcrumb, type Crumb } from "@/components/sections/local/LocalIntro";
import { Icon } from "@/components/ui/Icon";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SmartLink } from "@/components/ui/SmartLink";
import { Tag } from "@/components/ui/Tag";
import { useCarousel } from "@/components/ui/Carousel";
import { EYEBROW, H2 } from "./styles";

/**
 * Interactive parts of the Estate leasing page (Figma 2276:817; mobile 2011:21535): the video hero, the "Explore
 * the estate" carousel, the buildings grid, the full-bleed slider and the mobile sticky bar.
 */

/** Round 44px arrow buttons: outlined (prev) and filled ink (next), as drawn */
function RoundArrow({ dir, onClick, disabled, tone = "light" }: { dir: "prev" | "next"; onClick: () => void; disabled?: boolean; tone?: "light" | "onImage" }) {
  const filled = dir === "next";
  const cls =
    tone === "onImage"
      ? filled
        ? "bg-white text-ink"
        : "border border-white/70 bg-white/20 text-white"
      : filled
        ? "bg-ink text-white"
        : "border border-line bg-white text-ink";
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === "next" ? "Next slide" : "Previous slide"}
      className={`inline-flex size-11 items-center justify-center rounded-full transition-opacity disabled:opacity-40 ${cls}`}
    >
      <Icon name={dir === "next" ? "chevron_right" : "chevron_left"} size={22} />
    </button>
  );
}

/**
 * "Hero — full-bleed image or video" (2009:21391): a 760px (640 at 390) grey placeholder for the estate video with
 * a dark gradient, the breadcrumb at the top, then the white eyebrow, Bold 56 (36) title, 18 body and two buttons:
 * "View available space ↓" (white) and "Make an enquiry" (outline; desktop only, as drawn). "Pause video" toggles to
 * "Play video" (the video is a placeholder).
 */
export function EstateHero({
  crumbs,
  copy,
  spaceId,
  enquiryId,
}: {
  crumbs: Crumb[];
  copy: { eyebrow: string; title: string; body: string; primary: string; secondary: string; pause: string; play: string };
  spaceId: string;
  enquiryId: string;
}) {
  const [paused, setPaused] = useState(false);
  return (
    <section data-estate-hero aria-labelledby="estate-title" className="relative isolate flex min-h-[640px] flex-col overflow-hidden bg-[#C9CBD0] lg:min-h-[760px]">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-[#D1D3D8] via-[#B9BCC2] to-[#3B3F49]" />
      <Container className="pt-5 [&_a]:text-ink/70 [&_nav]:text-ink/70">
        <Breadcrumb items={crumbs} />
      </Container>
      <Container className="flex flex-1 flex-col justify-end pb-10 pt-16 lg:justify-center lg:pb-16">
        <div className="max-w-[900px] text-white">
          <p className="text-[12px] font-medium uppercase leading-[1.5] tracking-[0.02em] lg:text-[13px]">{copy.eyebrow}</p>
          <h1 id="estate-title" className="mt-3 text-[38px] font-bold leading-[1.1] tracking-[-0.02em] md:text-[48px] lg:text-[56px]">
            {copy.title}
          </h1>
          <p className="mt-4 max-w-[860px] text-[16px] leading-[1.45] md:text-[18px] lg:text-[20px]">{copy.body}</p>
          <div className="mt-6 flex flex-wrap gap-3 lg:mt-8">
            <a
              href={`#${spaceId}`}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-btn bg-white px-5 text-[15px] font-medium text-ink transition-colors hover:bg-surface"
            >
              {copy.primary}
              <Icon name="arrow_downward" size={18} />
            </a>
            <a
              href={`#${enquiryId}`}
              className="hidden min-h-[48px] items-center rounded-btn border border-white/80 px-5 text-[15px] font-medium text-white transition-colors hover:bg-white/10 md:inline-flex"
            >
              {copy.secondary}
            </a>
          </div>
        </div>
      </Container>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        className="absolute bottom-6 right-6 inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white/20 px-3.5 text-[13px] font-medium text-white backdrop-blur-sm hover:bg-white/30 lg:bottom-[78px] lg:right-[67px]"
      >
        <Icon name={paused ? "play_arrow" : "pause"} size={18} />
        {paused ? copy.play : copy.pause}
      </button>
    </section>
  );
}

/**
 * "Explore the estate" (2015:21803): eyebrow, Medium 32 heading and sub with round prev / next on the right, then
 * a track of large captioned images (one and a bit in view, 860 x 520 at 1440) and bar pager. Swipe on touch.
 */
export function EstateGallery({ copy }: { copy: { eyebrow: string; title: string; sub: string; slides: string[] } }) {
  const n = copy.slides.length;
  const { index, go, next, prev, canPrev, canNext, swipe } = useCarousel(n);
  const trackRef = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const track = trackRef.current;
    const item = track?.children[index] as HTMLElement | undefined;
    if (!track || !item) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: item.offsetLeft - track.offsetLeft, behavior: reduce ? "auto" : "smooth" });
  }, [index]);
  return (
    <section aria-labelledby="estate-gallery" className="overflow-hidden bg-white py-14 lg:py-[72px]">
      <Container className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className={EYEBROW}>{copy.eyebrow}</p>
          <h2 id="estate-gallery" className={`mt-2 ${H2}`}>
            {copy.title}
          </h2>
          <p className="mt-2 text-[15px] leading-[1.5] text-muted lg:text-[17px]">{copy.sub}</p>
        </div>
        <div className="hidden gap-3 md:flex">
          <RoundArrow dir="prev" onClick={prev} disabled={!canPrev} />
          <RoundArrow dir="next" onClick={next} disabled={!canNext} />
        </div>
      </Container>
      <Container className="mt-6 lg:mt-8">
        <ul
          ref={trackRef}
          {...swipe}
          aria-label={copy.title}
          className="no-scrollbar -mr-6 flex gap-4 overflow-x-hidden md:-mr-10 lg:-mr-[67px] lg:gap-6"
        >
          {copy.slides.map((s, i) => (
            <li key={s} className="w-[85%] shrink-0 md:w-[70%] lg:w-[860px]">
              <figure>
                <ImagePlaceholder label={s} className="aspect-[860/520] w-full rounded-control border border-muted" />
                <figcaption className="mt-3 text-[13px] leading-[1.5] text-muted">{s}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex items-center gap-1.5">
          {copy.slides.map((s, i) => (
            <button
              key={s}
              type="button"
              onClick={() => go(i)}
              aria-label={`Go to image ${i + 1}: ${s}`}
              aria-current={i === index ? "true" : undefined}
              className="-my-3 inline-flex h-10 items-center"
            >
              <span className={`block h-1.5 rounded-full transition-all ${i === index ? "w-7 bg-ink" : "w-1.5 bg-line"}`} />
            </button>
          ))}
        </div>
      </Container>
    </section>
  );
}

export type EstateBuilding = { status: string; title: string; location: string; type: string; size: string; href: string | null };

/**
 * "Available space — grid" (2010:21364): three building cards (image 2:1.9, radius 8, muted border; location and
 * status tags; Bold 18 title; Medium 15 type · size; "Explore →"), then "View all 5 buildings at Westlink →", which
 * shows the other two (and toggles back). One column at 390, three from 1024.
 */
export function EstateBuildings({
  id,
  copy,
}: {
  id: string;
  copy: { eyebrow: string; title: string; sub: string; buildings: EstateBuilding[]; shown: number; viewAll: string; showFewer: string; cta: string };
}) {
  const [all, setAll] = useState(false);
  const list = all ? copy.buildings : copy.buildings.slice(0, copy.shown);
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-4 bg-white py-14 lg:py-[72px]">
      <Container>
        <p className={EYEBROW}>{copy.eyebrow}</p>
        <h2 id={`${id}-title`} className={`mt-2 ${H2}`}>
          {copy.title}
        </h2>
        <p className="mt-2 text-[15px] leading-[1.5] text-muted lg:text-[17px]">{copy.sub}</p>
        <ul className="mt-6 grid gap-8 md:grid-cols-2 lg:mt-8 lg:grid-cols-3 lg:gap-6">
          {list.map((b) => (
            <li key={b.title}>
              <SmartLink href={b.href} className="group flex flex-col gap-3">
                <ImagePlaceholder className="aspect-[419/400] w-full rounded-control border border-muted" />
                <span className="flex flex-wrap gap-2">
                  <Tag>{b.location}</Tag>
                  <Tag>{b.status}</Tag>
                </span>
                <h3 className="text-[18px] font-bold leading-[1.4] text-ink underline-offset-4 group-hover:underline lg:text-[20px]">{b.title}</h3>
                <span className="flex flex-wrap items-center gap-2 text-[15px] font-medium text-ink">
                  <span>{b.type}</span>
                  <span aria-hidden="true">·</span>
                  <span>{b.size}</span>
                </span>
                <span className="inline-flex items-center gap-3 text-[13px] font-bold leading-5 text-[#393939] underline underline-offset-2">
                  {copy.cta}
                  <Icon name="arrow_forward" size={18} className="transition-transform group-hover:translate-x-1" />
                </span>
              </SmartLink>
            </li>
          ))}
        </ul>
        {copy.buildings.length > copy.shown && (
          <button
            type="button"
            onClick={() => setAll((a) => !a)}
            aria-expanded={all}
            className="mt-8 inline-flex min-h-10 items-center gap-3 text-[13px] font-bold leading-5 text-ink underline underline-offset-2"
          >
            {all ? copy.showFewer : copy.viewAll}
            <Icon name={all ? "arrow_upward" : "arrow_forward"} size={18} />
          </button>
        )}
      </Container>
    </section>
  );
}

/**
 * "Full-bleed image slider — the future of logistics" (2016:21896): a 640px (460) image placeholder with a dark
 * gradient, the white eyebrow, Medium 40 title and body at the bottom left, "01 / 04" and round prev / next at the
 * bottom right. Only one slide is drawn: the four slides repeat it.
 */
export function EstateSlider({ copy }: { copy: { eyebrow: string; title: string; body: string; count: number } }) {
  const { index, next, prev, canPrev, canNext, swipe } = useCarousel(copy.count);
  const pad = (v: number) => String(v).padStart(2, "0");
  return (
    <section aria-roledescription="carousel" aria-labelledby="estate-slider" {...swipe} className="relative isolate flex min-h-[460px] items-end overflow-hidden lg:min-h-[640px]">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-[#E4E5E8] via-[#BFC2C7] to-[#3B3F49]" />
      <Container className="flex w-full flex-col gap-6 pb-10 md:flex-row md:items-end md:justify-between lg:pb-14">
        <div key={index} className="anim-fade max-w-[640px] text-white">
          <p className="text-[12px] font-medium uppercase tracking-[0.02em]">{copy.eyebrow}</p>
          <h2 id="estate-slider" className="mt-2 text-[30px] font-medium leading-[1.2] tracking-[-0.02em] lg:text-[40px]">
            {copy.title}
          </h2>
          <p className="mt-3 text-[15px] leading-[1.5] lg:text-[17px]">{copy.body}</p>
        </div>
        <div className="flex items-center gap-3 text-white">
          <p aria-live="polite" className="mr-2 text-[13px] font-medium tabular-nums">
            <span className="sr-only">Slide </span>
            {pad(index + 1)} / {pad(copy.count)}
          </p>
          <RoundArrow dir="prev" onClick={prev} disabled={!canPrev} tone="onImage" />
          <RoundArrow dir="next" onClick={next} disabled={!canNext} tone="onImage" />
        </div>
      </Container>
    </section>
  );
}

/**
 * Mobile sticky bar (2011:22045): once the hero has scrolled away, a white bottom bar with "View space" (outline)
 * and "Enquire" (ink), each half width. Below 768 only.
 */
export function EstateStickyBar({ copy, spaceId, enquiryId }: { copy: { space: string; enquire: string }; spaceId: string; enquiryId: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.querySelector("[data-estate-hero]");
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting));
    io.observe(hero);
    return () => io.disconnect();
  }, []);
  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 shadow-panel transition-transform motion-reduce:transition-none md:hidden ${
        show ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
    >
      <div className="flex gap-3">
        <a
          href={`#${spaceId}`}
          tabIndex={show ? undefined : -1}
          className="inline-flex h-12 flex-1 items-center justify-center rounded-btn border border-ink bg-white text-[15px] font-medium text-ink"
        >
          {copy.space}
        </a>
        <a href={`#${enquiryId}`} tabIndex={show ? undefined : -1} className="inline-flex h-12 flex-1 items-center justify-center rounded-btn bg-ink text-[15px] font-medium text-white">
          {copy.enquire}
        </a>
      </div>
    </div>
  );
}
