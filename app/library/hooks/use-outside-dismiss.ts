"use client";

import { useEffect, type RefObject } from "react";

export function useOutsideDismiss(ref: RefObject<HTMLElement | null>, isActive: boolean, onDismiss: () => void) {
  useEffect(() => {
    if (!isActive) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) onDismiss();
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isActive, onDismiss, ref]);
}
