"use client";

import { useState, type KeyboardEvent } from "react";
import { getIconComponentName } from "../../lib/icon-component-name";
import { useDisclosure } from "../hooks/use-disclosure";
import IconArtwork, { type ArtworkTint } from "../../icon-artwork";
import type { IconDefinition } from "../../icon-data";
import CustomColorPicker from "./custom-color-picker";

const downloadSizes = ["24", "32", "64", "128", "256", "512"];

type InspectorTab = "code" | "design";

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
  const [activeTab, setActiveTab] = useState<InspectorTab>("design");
  const [copyFeedback, setCopyFeedback] = useState("");
  const [codeCopyFeedback, setCodeCopyFeedback] = useState("");
  const componentName = getIconComponentName(icon);
  const codeSnippet = `import { ${componentName} } from "@itshakemd/skribble-icons";\n\n<${componentName}\n  color="${iconColor}"\n  width={${downloadSize}}\n  height={${downloadSize}}\n/>`;

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, currentTab: InspectorTab) {
    const nextTab = event.key === "ArrowRight" || event.key === "ArrowDown"
      ? currentTab === "code" ? "design" : "code"
      : event.key === "ArrowLeft" || event.key === "ArrowUp"
        ? currentTab === "code" ? "design" : "code"
        : null;
    if (!nextTab) return;
    event.preventDefault();
    setActiveTab(nextTab);
    document.getElementById(`inspector-${nextTab}-tab`)?.focus();
  }

  async function copyComponentName() {
    try {
      await navigator.clipboard.writeText(componentName);
      setCopyFeedback("Copied");
    } catch {
      setCopyFeedback("Copy failed");
    }
    window.setTimeout(() => setCopyFeedback(""), 1600);
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(codeSnippet);
      setCodeCopyFeedback("Copied");
    } catch {
      setCodeCopyFeedback("Copy failed");
    }
    window.setTimeout(() => setCodeCopyFeedback(""), 1600);
  }

  return (
    <aside className={`library-inspector${isOpen ? " is-open" : ""}`} aria-labelledby="inspector-title">
      <header className="inspector-header">
        <div className="inspector-header-main">
          <h2 id="inspector-title">Icon inspector</h2>
          <button className="inspector-mobile-toggle" type="button" aria-expanded={isOpen} aria-controls="inspector-content" onClick={toggle}>
            <span>Icon inspector</span>
            <span className="inspector-mobile-chevron" aria-hidden="true" />
          </button>
        </div>
        <div className="inspector-tabs" role="tablist" aria-label="Inspector view">
          <button id="inspector-code-tab" className="inspector-tab" type="button" role="tab" aria-selected={activeTab === "code"} aria-controls="inspector-code-panel" tabIndex={activeTab === "code" ? 0 : -1} onClick={() => setActiveTab("code")} onKeyDown={(event) => handleTabKeyDown(event, "code")}>Code</button>
          <button id="inspector-design-tab" className="inspector-tab" type="button" role="tab" aria-selected={activeTab === "design"} aria-controls="inspector-design-panel" tabIndex={activeTab === "design" ? 0 : -1} onClick={() => setActiveTab("design")} onKeyDown={(event) => handleTabKeyDown(event, "design")}>Design</button>
        </div>
      </header>
      <div className="inspector-content" id="inspector-content">
        <section id="inspector-code-panel" className="inspector-tab-panel inspector-code-panel" role="tabpanel" aria-labelledby="inspector-code-tab" tabIndex={0} hidden={activeTab !== "code"}>
          <p className="inspector-code-description">Use this React component in your project.</p>
          <pre className="inspector-code-block"><code>{codeSnippet}</code></pre>
          <button className="button button-lime inspector-copy-code" type="button" onClick={copyCode}>{codeCopyFeedback || "Copy code"}</button>
        </section>
        <section id="inspector-design-panel" className="inspector-tab-panel inspector-design-panel" role="tabpanel" aria-labelledby="inspector-design-tab" tabIndex={0} hidden={activeTab !== "design"}>
          <div className="inspector-canvas" style={{ backgroundColor: previewBackground }} aria-label={`${icon.name} icon preview`}>
            <IconArtwork icon={icon} size={129} color={iconColor} className="inspector-artwork" />
          </div>
          <div className="inspector-filename-row">
            <div className="inspector-name-details">
              <span className="inspector-filename">{icon.slug}.svg</span>
              <code className="inspector-component-name">{componentName}</code>
            </div>
            <button className="inspector-copy-name" type="button" onClick={copyComponentName} aria-label={`Copy ${componentName} component name`}>{copyFeedback || "Copy name"}</button>
          </div>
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
        </section>
      </div>
    </aside>
  );
}

