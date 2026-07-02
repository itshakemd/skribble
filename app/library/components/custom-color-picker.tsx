"use client";

import { useRef } from "react";
import { useCustomColorPicker } from "../hooks/use-custom-color-picker";

export default function CustomColorPicker({ label, color, onChange }: { label: string; color: string; onChange: (color: string) => void }) {
  const pickerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const picker = useCustomColorPicker(color, onChange, label, pickerRef);

  return (
    <div className="custom-color-picker" ref={pickerRef}>
      <button ref={triggerRef} className="color-picker-trigger" type="button" aria-expanded={picker.isOpen} aria-haspopup="dialog" onClick={() => picker.setIsOpen((open) => !open)} onKeyDown={(event) => { if (event.key === "Escape") picker.setIsOpen(false); }}>
        <span className="color-picker-label">{label}</span>
        <span className="color-picker-swatch" style={{ backgroundColor: color }} aria-hidden="true" />
        <span className="color-picker-value">{color.toUpperCase()}</span>
        <span className={`color-picker-chevron${picker.isOpen ? " is-open" : ""}`} aria-hidden="true" />
      </button>
      {picker.isOpen && (
        <div className="color-picker-panel" role="dialog" aria-label={`${label} custom color`} onKeyDown={(event) => { if (event.key === "Escape") { picker.setIsOpen(false); triggerRef.current?.focus(); } }}>
          <div className="color-picker-panel-heading">
            <span>{label}</span>
            <span className="color-picker-preview" style={{ backgroundColor: color }} aria-hidden="true" />
          </div>
          <label className="color-picker-control" htmlFor={`${picker.inputId}-hue`}>
            <span>Hue</span>
            <input id={`${picker.inputId}-hue`} type="range" min="0" max="359" value={picker.hsv.h} onChange={(event) => picker.updateHsv("h", Number(event.currentTarget.value))} className="color-picker-range hue-range" aria-label={`${label} hue`} />
          </label>
          <label className="color-picker-control" htmlFor={`${picker.inputId}-saturation`}>
            <span>Saturation</span>
            <input id={`${picker.inputId}-saturation`} type="range" min="0" max="100" value={picker.hsv.s} onChange={(event) => picker.updateHsv("s", Number(event.currentTarget.value))} className="color-picker-range" style={{ background: `linear-gradient(90deg, ${picker.saturationStart}, ${picker.saturationEnd})` }} aria-label={`${label} saturation`} />
          </label>
          <label className="color-picker-control" htmlFor={`${picker.inputId}-brightness`}>
            <span>Brightness</span>
            <input id={`${picker.inputId}-brightness`} type="range" min="0" max="100" value={picker.hsv.v} onChange={(event) => picker.updateHsv("v", Number(event.currentTarget.value))} className="color-picker-range" style={{ background: `linear-gradient(90deg, #000000, ${picker.brightnessEnd})` }} aria-label={`${label} brightness`} />
          </label>
          <label className="color-picker-hex" htmlFor={`${picker.inputId}-hex`}>
            <span>Hex</span>
            <input id={`${picker.inputId}-hex`} value={picker.hexValue} onChange={(event) => picker.updateHex(event.currentTarget.value)} onBlur={picker.commitHex} onKeyDown={(event) => { if (event.key === "Enter") event.currentTarget.blur(); }} maxLength={7} spellCheck={false} aria-label={`${label} hex value`} />
          </label>
        </div>
      )}
    </div>
  );
}


