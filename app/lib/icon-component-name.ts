import { icons, type IconDefinition } from "../icon-data";

function toPascalCase(value: string) {
  return value
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join("");
}

function getBaseComponentName(icon: IconDefinition) {
  return `${toPascalCase(icon.slug)}Icon`;
}

const baseNameCounts = new Map<string, number>();
for (const icon of icons) {
  const name = getBaseComponentName(icon);
  baseNameCounts.set(name, (baseNameCounts.get(name) ?? 0) + 1);
}

export function getIconComponentName(icon: IconDefinition) {
  const baseName = getBaseComponentName(icon);
  return baseNameCounts.get(baseName)! > 1
    ? `${toPascalCase(icon.categorySlug)}${baseName}`
    : baseName;
}
