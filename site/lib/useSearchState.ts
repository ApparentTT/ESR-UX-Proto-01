"use client";

import { useCallback, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { parseFilters, searchHref, type Filters } from "./filters";

/** The URL is the single source of truth for applied filters. */
export function useSearchState() {
  const sp = useSearchParams();
  const router = useRouter();
  const key = sp.toString();

  const filters = useMemo(() => parseFilters(new URLSearchParams(key)), [key]);

  const setFilters = useCallback((f: Filters) => router.push(searchHref(f), { scroll: false }), [router]);

  return { filters, setFilters, queryKey: key, params: sp };
}
