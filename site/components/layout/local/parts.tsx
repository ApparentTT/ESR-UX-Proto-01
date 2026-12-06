"use client";

import { useRouter } from "next/navigation";
import { useId, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { SmartLink } from "@/components/ui/SmartLink";
import { ExploreLink } from "@/components/layout/nav/parts";
import type { PropertySearchBlock } from "@/config/local-nav";

/** The ESR Japan property search, where "Find available property" submits. */
export const PROPERTY_SEARCH_PATH = "/properties/search";

/** "Explore" in the local menus: the group ExploreLink, with open_in_new for a link to the ESR Group site (external) or another website (offsite). */
export function LocalExploreLink(props: { href: string | null; context?: string; external?: boolean; offsite?: boolean; label?: string; className?: string }) {
  return <ExploreLink {...props} />;
}

/**
 * "Find available property" (Our portfolio, Local Japan / desktop 2276:820 and mobile 1998:71718): the Bold 14
 * heading is the field's label; a grey field (54px, radius 8 on desktop; a 51px pill on mobile) with a search
 * button at its right; the popular regions as outline chips (desktop), each opening the property search
 * filtered to that region; then "View all properties in Japan". Enter or the button opens the ESR Japan
 * property search with the text as its query; an empty field keeps focus in it. onSubmitted lets the header
 * close its layer.
 */
export function PropertySearchForm({
  block,
  onSubmitted,
  className = "",
  compact,
}: {
  block: PropertySearchBlock;
  onSubmitted?: () => void;
  className?: string;
  /** Mobile: pill field, tighter gaps */
  compact?: boolean;
}) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const id = useId();
  return (
    <div className={className}>
      <form
        role="search"
        aria-label={block.heading}
        onSubmit={(e) => {
          e.preventDefault();
          const query = q.trim();
          if (!query) return inputRef.current?.focus();
          onSubmitted?.();
          router.push(`${PROPERTY_SEARCH_PATH}?q=${encodeURIComponent(query)}`);
        }}
      >
        <label htmlFor={id} className="block text-[14px] font-bold leading-5 text-[#393939]">
          {block.heading}
        </label>
        <div className={`relative ${compact ? "mt-3" : "mt-[17px]"}`}>
          <input
            ref={inputRef}
            id={id}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={block.placeholder}
            autoComplete="off"
            enterKeyHint="search"
            className={`w-full bg-surface pl-4 pr-14 text-[14px] font-medium leading-5 text-ink placeholder:text-muted-surface ${compact ? "h-[51px] rounded-full" : "h-[54px] rounded-[8px]"}`}
          />
          <button
            type="submit"
            aria-label="Search properties"
            className="absolute right-1.5 top-1/2 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full hover:bg-line/60"
          >
            <Icon name="search" size={20} className="text-ink" />
          </button>
        </div>
      </form>
      {block.popular && (
        <div className="mt-[18px] flex flex-wrap items-center gap-x-2 gap-y-2">
          <span className="mr-0.5 text-[13px] leading-5 text-muted">{block.popular.label}</span>
          {block.popular.links.map((l) => (
            <SmartLink
              key={l.label}
              href={l.href}
              onClick={() => onSubmitted?.()}
              className="inline-flex h-[30px] items-center rounded-full border border-line bg-white px-3 text-[13px] font-medium leading-5 text-ink hover:border-ink"
            >
              {l.label}
            </SmartLink>
          ))}
        </div>
      )}
      <div className={`flex ${compact ? "mt-3" : block.popular ? "mt-5" : "mt-8"}`}>
        <ExploreLink href={block.link.href} label={block.link.label} />
      </div>
    </div>
  );
}
