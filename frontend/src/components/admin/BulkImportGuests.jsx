import { useRef, useState } from "react";
import { parseGuestFile } from "../../utils/parseGuestFile.js";

const SAMPLE_ROWS = [
  { name: "Jane Doe", table: "1", seat: "5" },
  { name: "John Smith", table: "2", seat: "3" },
];

function buildSampleCsv(showTable, showSeat) {
  const headers = ["Name"];
  if (showTable) headers.push("Table");
  if (showSeat) headers.push("Seat");
  const lines = [headers.join(",")];
  SAMPLE_ROWS.forEach((r) => {
    const cols = [r.name];
    if (showTable) cols.push(r.table);
    if (showSeat) cols.push(r.seat);
    lines.push(cols.join(","));
  });
  return lines.join("\n");
}

export function BulkImportGuests({ showTable, showSeat, onConfirm }) {
  const fileInputRef = useRef(null);
  const [preview, setPreview] = useState(null); // { guests, skipped }
  const [error, setError] = useState("");
  const [justImported, setJustImported] = useState(0);

  async function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");
    setPreview(null);

    const result = await parseGuestFile(file);
    if (result.error) {
      setError(result.error);
    } else if (result.guests.length === 0) {
      setError("No guest rows with a name were found in that file.");
    } else {
      setPreview({ guests: result.guests, skipped: result.skipped });
    }
    e.target.value = "";
  }

  function handleConfirm() {
    if (!preview) return;
    onConfirm(preview.guests);
    setJustImported(preview.guests.length);
    setPreview(null);
    setTimeout(() => setJustImported(0), 2500);
  }

  function handleCancel() {
    setPreview(null);
  }

  function handleDownloadSample() {
    const csv = buildSampleCsv(showTable, showSeat);
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "guest-list-template.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="bulk-import">
      <div className="bulk-import-row">
        <div className="bulk-import-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => fileInputRef.current?.click()}
          >
            Upload guest list
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx,.xls,.csv"
            hidden
            onChange={handleFileChange}
          />
          <button type="button" className="link-button" onClick={handleDownloadSample}>
            Download sample file
          </button>
        </div>

        <div className="sample-format">
          <p className="muted sample-format-label">Expected format</p>
          <table className="sample-table">
            <thead>
              <tr>
                <th>Name</th>
                {showTable && <th>Table</th>}
                {showSeat && <th>Seat</th>}
              </tr>
            </thead>
            <tbody>
              {SAMPLE_ROWS.map((r) => (
                <tr key={r.name}>
                  <td>{r.name}</td>
                  {showTable && <td>{r.table}</td>}
                  {showSeat && <td>{r.seat}</td>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {error && <p className="error-text">{error}</p>}
      {justImported > 0 && (
        <p className="import-success">Imported {justImported} guest{justImported === 1 ? "" : "s"} ✓</p>
      )}

      {preview && (
        <div className="import-preview">
          <p className="import-preview-summary">
            <strong>{preview.guests.length}</strong> guest{preview.guests.length === 1 ? "" : "s"}{" "}
            ready to import
            {preview.skipped > 0 && (
              <> — {preview.skipped} row{preview.skipped === 1 ? "" : "s"} skipped (no name)</>
            )}
          </p>
          <div className="import-preview-list">
            {preview.guests.slice(0, 8).map((g, i) => (
              <div key={i} className="import-preview-row">
                <span>{g.name}</span>
                <span className="muted">
                  {showTable && g.table ? `Table ${g.table}` : ""}
                  {showTable && g.table && showSeat && g.seat ? " · " : ""}
                  {showSeat && g.seat ? `Seat ${g.seat}` : ""}
                  {!((showTable && g.table) || (showSeat && g.seat)) ? "No table/seat" : ""}
                </span>
              </div>
            ))}
            {preview.guests.length > 8 && (
              <p className="muted import-preview-more">
                …and {preview.guests.length - 8} more
              </p>
            )}
          </div>
          <div className="import-preview-buttons">
            <button type="button" className="btn-primary" onClick={handleConfirm}>
              Confirm import
            </button>
            <button type="button" className="secondary" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
