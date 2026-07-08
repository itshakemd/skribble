"use client";

import { useMemo, useState } from "react";
import { iconCategories, icons, type IconDefinition } from "../../icon-data";
import { buildIconSvg } from "../lib/icon-export";
import { downloadSvg } from "../lib/download-svg";
import { SVG_DOWNLOAD_ERROR } from "../lib/download-messages";
import type { ArtworkTint } from "../../icon-artwork";
import { useDebouncedValue } from "./use-debounced-value";
import { useVisibleLimit } from "./use-visible-limit";

const initialPageSize = 18;

export function useLibraryController() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All icons");
  const [selectedSlug, setSelectedSlug] = useState("rocket");
  const [inspectedSlug, setInspectedSlug] = useState("camera");
  const [iconColor, setIconColor] = useState<ArtworkTint>("#171717");
  const [previewBackground, setPreviewBackground] = useState("#dedede");
  const [downloadSize, setDownloadSize] = useState("128");
  const [downloadStatus, setDownloadStatus] = useState("");
  const searchQuery = useDebouncedValue(query, 180);
  const visibleLimit = useVisibleLimit(initialPageSize);
  const isSearching = query !== searchQuery;

  const visibleIcons = useMemo(() => icons.filter((icon) => {
    const matchesCategory = category === "All icons" || icon.category === category;
    const matchesQuery = `${icon.slug} ${icon.name} ${icon.category}`.toLowerCase().includes(searchQuery.trim().toLowerCase());
    return matchesCategory && matchesQuery;
  }), [category, searchQuery]);
  const displayedIcons = visibleIcons.slice(0, visibleLimit.visibleLimit);
  const inspectedIcon = icons.find((icon) => icon.id === inspectedSlug) ?? icons[0];

  function selectIcon(icon: IconDefinition) {
    setSelectedSlug(icon.id);
    setInspectedSlug(icon.id);
  }

  function updateQuery(value: string) {
    setQuery(value);
    visibleLimit.resetVisibleLimit();
  }

  function updateCategory(value: string) {
    setCategory(value);
    visibleLimit.resetVisibleLimit();
  }

  async function downloadIcon() {
    try {
      const svg = await buildIconSvg(inspectedIcon, iconColor, previewBackground, downloadSize);
      const filename = downloadSvg(svg, `${inspectedIcon.id}-${downloadSize}.svg`);
      setDownloadStatus(`Downloaded ${filename}`);
    } catch {
      setDownloadStatus(SVG_DOWNLOAD_ERROR);
    }
  }

  return {
    category,
    downloadIcon,
    downloadSize,
    downloadStatus,
    displayedIcons,
    iconColor,
    iconCategories,
    inspectedIcon,
    isSearching,
    previewBackground,
    query,
    selectIcon,
    selectedSlug,
    setDownloadSize,
    setIconColor,
    setPreviewBackground,
    showMore: visibleLimit.revealNextPage,
    updateCategory,
    updateQuery,
    visibleIcons,
  };
}
