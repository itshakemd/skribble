import type { CSSProperties } from "react";
import type { IconDefinition } from "./icon-data";
import { getArtworkScale } from "./lib/artwork-scale";

export type ArtworkColor = "White" | "Ink";
export type ArtworkTint = ArtworkColor | `#${string}`;

const colorFilters: Record<ArtworkColor, string> = {
  White: "brightness(0) invert(1)",
  Ink: "brightness(0)",
};

export default function IconArtwork({
  icon,
  size = 51,
  color = "Ink",
  className = "",
}: {
  icon: IconDefinition;
  size?: number;
  color?: ArtworkTint;
  className?: string;
}) {
  const isPresetColor = Object.prototype.hasOwnProperty.call(colorFilters, color);

  return (
    <span className={`icon-artwork ${className}`.trim()} style={{ width: size, height: size } as CSSProperties} aria-hidden="true">
      {icon.layers.map((layer, index) => {
        const scale = getArtworkScale(size, layer.intrinsicSize?.[0] ?? 51);
        return (
          <span key={`${layer.src}-${index}`} className="icon-artwork-layer" style={{ inset: layer.containerInset ?? "0" }}>
            {isPresetColor ? (
              <img
                className="icon-artwork-image"
                src={layer.src}
                alt=""
                draggable={false}
                style={{
                  inset: layer.imageInset ?? "0",
                  width: layer.intrinsicSize?.[0] ?? 51,
                  height: layer.intrinsicSize?.[1] ?? 51,
                  transform: `scale(${scale})`,
                  filter: colorFilters[color as ArtworkColor],
                }}
              />
            ) : (
              <span
                className="icon-artwork-custom-image"
                style={{
                  inset: layer.imageInset ?? "0",
                  width: layer.intrinsicSize?.[0] ?? 51,
                  height: layer.intrinsicSize?.[1] ?? 51,
                  transform: `scale(${scale})`,
                  backgroundColor: color,
                  maskImage: `url("${layer.src}")`,
                  WebkitMaskImage: `url("${layer.src}")`,
                  maskSize: "100% 100%",
                  WebkitMaskSize: "100% 100%",
                  maskRepeat: "no-repeat",
                  WebkitMaskRepeat: "no-repeat",
                }}
              />
            )}
          </span>
        );
      })}
    </span>
  );
}

