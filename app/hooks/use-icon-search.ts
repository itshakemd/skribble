"use client";

import { useMemo } from "react";
import { searchIcons } from "../lib/search-icons";
import type { IconDefinition } from "../icon-data";

export function useIconSearch(items: IconDefinition[], query: string) {
  return useMemo(() => searchIcons(items, query), [items, query]);
}

