"use client";

import { useCallback, useState, type RefObject } from "react";
import { hexToHsv, hsvToHex, normalizeHex, type HsvColor } from "../lib/color";
import { isHexColor } from "../lib/color-validation";
import { useOutsideDismiss } from "./use-outside-dismiss";

export function useCustomColorPicker(color: string, onChange: (color: string) => void, label: string, pickerRef: RefObject<HTMLDivElement | null>) {
  const [isOpen, setIsOpen] = useState(false);
  const [hsv, setHsv] = useState(() => hexToHsv(color));
  const [hexValue, setHexValue] = useState(color.toUpperCase());
  const inputId = `color-picker-${label.toLowerCase().replace(/\s+/g, "-")}`;
  const dismiss = useCallback(() => setIsOpen(false), []);
  useOutsideDismiss(pickerRef, isOpen, dismiss);

  function updateHsv(part: keyof HsvColor, value: number) {
    const next = { ...hsv, [part]: value };
    setHsv(next);
    const nextHex = hsvToHex(next);
    setHexValue(nextHex.toUpperCase());
    onChange(nextHex);
  }

  function updateHex(value: string) {
    setHexValue(value.toUpperCase());
    if (isHexColor(value)) {
      const nextHex = normalizeHex(value);
      setHsv(hexToHsv(nextHex));
      onChange(nextHex);
    }
  }

  function commitHex() {
    const nextHex = normalizeHex(hexValue, color);
    setHexValue(nextHex.toUpperCase());
    setHsv(hexToHsv(nextHex));
    onChange(nextHex);
  }

  return {
    brightnessEnd: hsvToHex({ h: hsv.h, s: hsv.s, v: 100 }),
    commitHex,
    hexValue,
    hsv,
    inputId,
    isOpen,
    saturationEnd: hsvToHex({ h: hsv.h, s: 100, v: hsv.v }),
    saturationStart: hsvToHex({ h: hsv.h, s: 0, v: hsv.v }),
    setIsOpen,
    updateHex,
    updateHsv,
  };
}
