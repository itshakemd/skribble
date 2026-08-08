"use client";

import { useDisclosure } from "../hooks/use-disclosure";
import IconArtwork, { type ArtworkTint } from "../../icon-artwork";
import type { IconDefinition } from "../../icon-data";
import CustomColorPicker from "./custom-color-picker";

const downloadSizes = ["24", "32", "64", "128", "256", "512"];

type LibraryInspectorProps = {
  icon: IconDefinition;
  iconColor: ArtworkTint;
  onIconColorChange: (color: ArtworkTint) => void;
  previewBackground: string;
  onBackgroundChange: (background: string) => void;
  downloadSize: string;
  onDownloadSizeChange: (size: string) => void;
  onDownload: () => void;
  downloadStatus: string;
};

export default function LibraryInspector({ icon, iconColor, onIconColorChange, previewBackground, onBackgroundChange, downloadSize, onDownloadSizeChange, onDownload, downloadStatus }: LibraryInspectorProps) {
  const { isOpen, toggle } = useDisclosure();

  return (
    <aside className={`library-inspector${isOpen ? " is-open" : ""}`} aria-labelledby="inspector-title">
      <header className="inspector-header">
        <h2 id="inspector-title">Icon inspector</h2>
        <button className="inspector-mobile-toggle" type="button" aria-expanded={isOpen} aria-controls="inspector-content" onClick={toggle}>
          <span>Icon inspector</span>
          <span className="inspector-mobile-chevron" aria-hidden="true" />
        </button>
      </header>
      <div className="inspector-content" id="inspector-content">
        <div className="inspector-canvas" style={{ backgroundColor: previewBackground }} aria-label={`${icon.name} icon preview`}>
          <IconArtwork icon={icon} size={129} color={iconColor} className="inspector-artwork" />
        </div>
        <span className="inspector-filename">{icon.slug}.svg</span>
        <div className="inspector-divider" />
        <div className="inspector-color-controls">
          <CustomColorPicker label="Icon color" color={iconColor} onChange={(color) => onIconColorChange(color as ArtworkTint)} />
          <CustomColorPicker label="Background" color={previewBackground} onChange={onBackgroundChange} />
        </div>
        <fieldset className="inspector-size-group">
          <legend>Download size</legend>
          <span className="inspector-size-value">{downloadSize} × {downloadSize} px</span>
          <div className="inspector-size-options">
            {downloadSizes.map((size) => (
              <button key={size} className={`inspector-size-option${downloadSize === size ? " is-active" : ""}`} type="button" onClick={() => onDownloadSizeChange(size)} aria-label={`Set download size to ${size} pixels`} aria-pressed={downloadSize === size}>{size}</button>
            ))}
          </div>
        </fieldset>
        <div className="inspector-actions">
          <button className="button button-lime inspector-download-button" type="button" onClick={onDownload}>Download SVG <img className="download-mark" src="/assets/figma/download-vector-artwork.svg" alt="" /></button>
          <p className="inspector-download-status" role="status">{downloadStatus}</p>
        </div>
      </div>
    </aside>
  );
}



