"use client";

import { useState } from "react";

export function useVisibleLimit(pageSize: number) {
  const [visibleLimit, setVisibleLimit] = useState(pageSize);

  function revealNextPage() {
    setVisibleLimit((limit) => limit + pageSize);
  }

  function resetVisibleLimit() {
    setVisibleLimit(pageSize);
  }

  return { visibleLimit, revealNextPage, resetVisibleLimit };
}
