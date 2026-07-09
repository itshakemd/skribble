"use client";

import { useState } from "react";

export function useDisclosure(initiallyOpen = false) {
  const [isOpen, setIsOpen] = useState(initiallyOpen);
  return { isOpen, setIsOpen, toggle: () => setIsOpen((open) => !open) };
}
