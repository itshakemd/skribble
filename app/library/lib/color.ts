export type HsvColor = { h: number; s: number; v: number };

export function normalizeHex(value: string, fallback = "#171717") {
  const hex = value.trim().replace(/^#/, "");
  if (/^[0-9a-f]{3}$/i.test(hex)) return `#${hex.split("").map((part) => part + part).join("")}`;
  if (/^[0-9a-f]{6}$/i.test(hex)) return `#${hex}`;
  return fallback;
}

export function hexToHsv(value: string): HsvColor {
  const hex = normalizeHex(value).slice(1);
  const red = Number.parseInt(hex.slice(0, 2), 16) / 255;
  const green = Number.parseInt(hex.slice(2, 4), 16) / 255;
  const blue = Number.parseInt(hex.slice(4, 6), 16) / 255;
  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  const delta = max - min;
  let hue = 0;

  if (delta !== 0) {
    if (max === red) hue = 60 * (((green - blue) / delta) % 6);
    else if (max === green) hue = 60 * ((blue - red) / delta + 2);
    else hue = 60 * ((red - green) / delta + 4);
  }

  return { h: (Math.round(hue) + 360) % 360, s: max === 0 ? 0 : Math.round((delta / max) * 100), v: Math.round(max * 100) };
}

export function hsvToHex({ h, s, v }: HsvColor) {
  const saturation = s / 100;
  const value = v / 100;
  const chroma = value * saturation;
  const hueSection = ((h % 360) + 360) % 360 / 60;
  const secondary = chroma * (1 - Math.abs((hueSection % 2) - 1));
  const offset = value - chroma;
  const [red, green, blue] = hueSection < 1 ? [chroma, secondary, 0]
    : hueSection < 2 ? [secondary, chroma, 0]
    : hueSection < 3 ? [0, chroma, secondary]
    : hueSection < 4 ? [0, secondary, chroma]
    : hueSection < 5 ? [secondary, 0, chroma]
    : [chroma, 0, secondary];
  return `#${[red, green, blue].map((channel) => Math.round((channel + offset) * 255).toString(16).padStart(2, "0")).join("")}`;
}
