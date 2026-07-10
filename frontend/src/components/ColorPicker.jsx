export const DEFAULT_COLORS = ["#000000", "#FFFFFF"];

const PALETTE = [
  "#EF4444",
  "#F97316",
  "#F59E0B",
  "#EAB308",
  "#84CC16",
  "#22C55E",
  "#10B981",
  "#14B8A6",
  "#06B6D4",
  "#0EA5E9",
  "#3B82F6",
  "#1E3A8A",
  "#6366F1",
  "#8B5CF6",
  "#A855F7",
  "#D946EF",
  "#EC4899",
  "#F43F5E",
  "#78350F",
  "#57534E",
  "#6B7280",
  "#9CA3AF",
  "#000000",
  "#FFFFFF",
];

function ColorSlot({ label, color, onChange }) {
  return (
    <div className="color-slot">
      <div className="color-slot-head">
        <span className="color-slot-label">{label}</span>
        <span className="color-slot-value">{color.toUpperCase()}</span>
      </div>
      <div className="color-slot-row">
        <input
          type="color"
          className="color-wheel"
          value={color}
          onChange={(e) => onChange(e.target.value)}
          aria-label={`${label} — pick from color wheel`}
        />
        <div className="color-swatches">
          {PALETTE.map((swatch) => (
            <button
              key={swatch}
              type="button"
              className={`color-swatch ${swatch.toLowerCase() === color.toLowerCase() ? "is-selected" : ""}`}
              style={{ background: swatch }}
              onClick={() => onChange(swatch)}
              aria-label={swatch}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function ColorPicker({ value, onChange }) {
  const colorA = value[0] || DEFAULT_COLORS[0];
  const colorB = value[1] || DEFAULT_COLORS[1];

  return (
    <div className="color-picker">
      <ColorSlot label="Color 1" color={colorA} onChange={(c) => onChange([c, colorB])} />
      <ColorSlot label="Color 2" color={colorB} onChange={(c) => onChange([colorA, c])} />
    </div>
  );
}
