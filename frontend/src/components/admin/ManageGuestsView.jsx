import { useState } from "react";
import { useEvents } from "../../context/EventsContext.jsx";
import { useGuestSearch } from "../../hooks/useGuestSearch.js";
import { Pagination } from "./Pagination.jsx";
import { BulkImportGuests } from "./BulkImportGuests.jsx";

function seatLabel(event, guest) {
  const mode = event.seatingMode;
  if (mode === "table") return guest.table ? `Table ${guest.table}` : "No table";
  if (mode === "seat") return guest.seat ? `Seat ${guest.seat}` : "No seat";
  const parts = [];
  if (guest.table) parts.push(`Table ${guest.table}`);
  if (guest.seat) parts.push(`Seat ${guest.seat}`);
  return parts.length ? parts.join(" · ") : "No table/seat";
}

function numberOptions(count) {
  return Array.from({ length: count }, (_, i) => String(i + 1));
}

function GuestRow({ event, guest, showTable, showSeat, tableOptions, seatOptions, onUpdate, onRemove }) {
  const [table, setTable] = useState(guest.table);
  const [seat, setSeat] = useState(guest.seat);
  const [justUpdated, setJustUpdated] = useState(false);
  const [confirmingRemove, setConfirmingRemove] = useState(false);
  const dirty = table !== guest.table || seat !== guest.seat;

  function handleUpdateClick() {
    onUpdate(guest.id, { table, seat });
    setJustUpdated(true);
    setTimeout(() => setJustUpdated(false), 1600);
  }

  function handleConfirmRemove() {
    onRemove(guest.id);
  }

  return (
    <div className="admin-row">
      <div className="admin-row-main">
        <span className="admin-email">{guest.name}</span>
        <span className="muted admin-date">{seatLabel(event, guest)}</span>
      </div>
      <div className="admin-row-actions guest-edit-actions">
        {confirmingRemove ? (
          <>
            <span className="confirm-prompt">Remove {guest.name}?</span>
            <button type="button" className="btn-danger small" onClick={handleConfirmRemove}>
              Confirm
            </button>
            <button
              type="button"
              className="secondary small"
              onClick={() => setConfirmingRemove(false)}
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            {showTable && (
              <select
                className="mini-input"
                value={table}
                onChange={(e) => setTable(e.target.value)}
              >
                <option value="" disabled>
                  Table
                </option>
                {tableOptions.map((n) => (
                  <option key={n} value={n}>
                    Table {n}
                  </option>
                ))}
              </select>
            )}
            {showSeat && (
              <select className="mini-input" value={seat} onChange={(e) => setSeat(e.target.value)}>
                <option value="" disabled>
                  Seat
                </option>
                {seatOptions.map((n) => (
                  <option key={n} value={n}>
                    Seat {n}
                  </option>
                ))}
              </select>
            )}
            <button
              type="button"
              className={`btn-secondary small ${justUpdated ? "is-confirmed" : ""}`}
              disabled={!dirty}
              onClick={handleUpdateClick}
            >
              {justUpdated ? "Updated ✓" : "Update"}
            </button>
            <button
              type="button"
              className="secondary small"
              onClick={() => setConfirmingRemove(true)}
            >
              Remove
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export function ManageGuestsView({ event }) {
  const { addGuest, addGuestsBulk, removeGuest, updateGuest } = useEvents();
  const [name, setName] = useState("");
  const [table, setTable] = useState("");
  const [seat, setSeat] = useState("");

  const { search, setSearch, page, setPage, totalPages, pageItems, totalCount } = useGuestSearch(
    event.guests
  );

  const showTable = event.seatingMode === "table" || event.seatingMode === "table_seat";
  const showSeat = event.seatingMode === "seat" || event.seatingMode === "table_seat";
  const tableOptions = numberOptions(event.tableCount || 0);
  const seatOptions = numberOptions(event.seatCount || 0);

  function handleAdd(e) {
    e.preventDefault();
    addGuest(event.id, { name, table, seat });
    setName("");
    setTable("");
    setSeat("");
  }

  function handleUpdateGuest(guestId, updates) {
    updateGuest(event.id, guestId, updates);
  }

  function handleRemoveGuest(guestId) {
    removeGuest(event.id, guestId);
  }

  function handleBulkImport(guestList) {
    addGuestsBulk(event.id, guestList);
  }

  return (
    <div className="panel">
      <h2>Manage guests</h2>
      <form className="event-form guest-add-form" onSubmit={handleAdd}>
        <label>
          Guest name
          <input value={name} onChange={(e) => setName(e.target.value)} required />
        </label>
        {showTable && (
          <label>
            Table
            <select value={table} onChange={(e) => setTable(e.target.value)} required>
              <option value="" disabled>
                Select table
              </option>
              {tableOptions.map((n) => (
                <option key={n} value={n}>
                  Table {n}
                </option>
              ))}
            </select>
          </label>
        )}
        {showSeat && (
          <label>
            Seat
            <select value={seat} onChange={(e) => setSeat(e.target.value)} required>
              <option value="" disabled>
                Select seat
              </option>
              {seatOptions.map((n) => (
                <option key={n} value={n}>
                  Seat {n}
                </option>
              ))}
            </select>
          </label>
        )}
        <button type="submit">Add guest</button>
      </form>

      <BulkImportGuests showTable={showTable} showSeat={showSeat} onConfirm={handleBulkImport} />

      <input
        className="search-input"
        placeholder="Search by name, table, or seat..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {event.guests.length === 0 ? (
        <p className="muted">No guests yet. Add your first guest above.</p>
      ) : totalCount === 0 ? (
        <p className="muted">No guests match "{search}".</p>
      ) : (
        <>
          <div className="admin-list">
            {pageItems.map((guest) => (
              <GuestRow
                key={guest.id}
                event={event}
                guest={guest}
                showTable={showTable}
                showSeat={showSeat}
                tableOptions={tableOptions}
                seatOptions={seatOptions}
                onUpdate={handleUpdateGuest}
                onRemove={handleRemoveGuest}
              />
            ))}
          </div>
          <Pagination page={page} totalPages={totalPages} onChange={setPage} />
        </>
      )}
    </div>
  );
}
