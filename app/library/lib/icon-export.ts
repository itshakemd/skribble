import type { IconDefinition } from "../../icon-data";
import { composeSvgLayers } from "./compose-svg-layers";
import { recolorSvg } from "./recolor-svg";

function encodeSvg(svg: string) {
  const bytes = new TextEncoder().encode(svg);
  let binary = "";
  for (let index = 0; index < bytes.length; index += 1) binary += String.fromCharCode(bytes[index]);
  return `data:image/svg+xml;base64,${btoa(binary)}`;
}

export async function buildIconSvg(icon: IconDefinition, color: string, background: string, size: string) {
  const canvasSize = icon.layers[0]?.intrinsicSize?.[0] ?? 128;
  const sourceSvgs = await Promise.all(icon.layers.map((layer) => fetch(layer.src).then((response) => response.text())));
  const encodedLayers = sourceSvgs.map((svg) => encodeSvg(recolorSvg(svg, color)));
  const body = composeSvgLayers(icon, canvasSize, encodedLayers);
  const backgroundRect = `<rect width="${canvasSize}" height="${canvasSize}" fill="${background}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${canvasSize} ${canvasSize}">${backgroundRect}${body}</svg>`;
}
