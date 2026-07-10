const OPTIONS = [
  { value: "table", label: "Table only" },
  { value: "table_seat", label: "Table & seat" },
  { value: "seat", label: "Seat only" },
];

export function SeatingModeSelect({ value, onChange }) {
  return (
    <div className="seating-select">
      {OPTIONS.map((opt) => (
        <button
          key={opt.value}
          type="button"
          className={`seating-option ${value === opt.value ? "active" : ""}`}
          onClick={() => onChange(opt.value)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
