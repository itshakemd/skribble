"use client";

import { useSyncExternalStore } from "react";
import { icons, type IconDefinition } from "./icon-data";

const storageKey = "skribble-header-icon";
const listeners = new Set<() => void>();
let selectedIconId = icons[0].id;

function readStoredIconId() {
  try {
    return window.sessionStorage.getItem(storageKey) ?? icons[0].id;
  } catch {
    return icons[0].id;
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const storedIconId = readStoredIconId();
  if (storedIconId !== selectedIconId) {
    selectedIconId = storedIconId;
    listener();
  }
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return selectedIconId;
}

function getServerSnapshot() {
  return icons[0].id;
}

function pickRandomIcon(excludedId?: string): IconDefinition {
  const candidates = icons.filter((icon) => icon.id !== excludedId);
  return candidates[Math.floor(Math.random() * candidates.length)] ?? icons[0];
}

function setSelectedIcon(icon: IconDefinition) {
  selectedIconId = icon.id;
  try {
    window.sessionStorage.setItem(storageKey, icon.id);
  } catch {
    selectedIconId = icon.id;
  }
  listeners.forEach((listener) => listener());
}

export default function RandomBrandMark() {
  const iconId = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const icon = icons.find((item) => item.id === iconId) ?? icons[0];

  function changeIcon() {
    setSelectedIcon(pickRandomIcon(icon.id));
  }

  return (
    <button
      className="brand-stamp"
      type="button"
      onClick={changeIcon}
      aria-label={`Show another header icon. Current icon: ${icon.name}`}
      title="Click to change the icon"
    >
      <img src={`/api/icons/${icon.categorySlug}/${icon.slug}`} alt="" />
    </button>
  );
}
