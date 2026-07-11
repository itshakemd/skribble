import type { IconDefinition } from "../../icon-data";

function parseInsets(value = "0") {
  const parts = value.trim().split(/\s+/).map((part) => Number.parseFloat(part) || 0);
  if (parts.length === 1) return [parts[0], parts[0], parts[0], parts[0]] as const;
  if (parts.length === 2) return [parts[0], parts[1], parts[0], parts[1]] as const;
  if (parts.length === 3) return [parts[0], parts[1], parts[2], parts[1]] as const;
  return [parts[0] ?? 0, parts[1] ?? 0, parts[2] ?? 0, parts[3] ?? 0] as const;
}

export function composeSvgLayers(icon: IconDefinition, canvasSize: number, encodedLayers: string[]) {
  return icon.layers.map((layer, index) => {
    const [top, right, bottom, left] = parseInsets(layer.containerInset);
    const width = canvasSize - left - right;
    const height = canvasSize - top - bottom;
    const [imageTop, imageRight, imageBottom, imageLeft] = parseInsets(layer.imageInset);
    const x = left + (width * imageLeft) / 100;
    const y = top + (height * imageTop) / 100;
    const imageWidth = width * (1 - (imageLeft + imageRight) / 100);
    const imageHeight = height * (1 - (imageTop + imageBottom) / 100);
    return `<image href="${encodedLayers[index]}" x="${x}" y="${y}" width="${imageWidth}" height="${imageHeight}" preserveAspectRatio="none"/>`;
  }).join("");
}
