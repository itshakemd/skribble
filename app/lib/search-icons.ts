import type { IconDefinition } from "../icon-data";

export function searchIcons(items: IconDefinition[], query: string) {
  const searchTerm = query.trim().toLowerCase();
  return items.filter((icon) => `${icon.slug} ${icon.name} ${icon.category}`.toLowerCase().includes(searchTerm));
}
