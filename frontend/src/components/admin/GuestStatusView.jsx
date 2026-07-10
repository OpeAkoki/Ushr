import { useEvents } from "../../context/EventsContext.jsx";
import { useGuestSearch } from "../../hooks/useGuestSearch.js";
import { Pagination } from "./Pagination.jsx";

function StatusBadge({ status }) {
  const isAdmitted = status === "admitted";
  return (
    <span className={`badge ${isAdmitted ? "badge-success" : "badge-danger"}`}>
      {isAdmitted ? "Admitted" : "Not admitted"}
    </span>
  );
}

export function GuestStatusView({ event }) {
  const { regenerateOtp } = useEvents();
  const admittedCount = event.guests.filter((g) => g.status === "admitted").length;
  const { search, setSearch, page, setPage, totalPages, pageItems, totalCount } = useGuestSearch(
    event.guests
  );

  return (
    <div className="panel">
      <div className="panel-head">
        <h2>Guest status</h2>
        <span className="muted">
          {admittedCount}/{event.guests.length} admitted
        </span>
      </div>

      <input
        className="search-input"
        placeholder="Search by name, table, or seat..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {event.guests.length === 0 ? (
        <p className="muted">No guests yet.</p>
      ) : totalCount === 0 ? (
        <p className="muted">No guests match "{search}".</p>
      ) : (
        <>
          <div className="admin-list">
            {pageItems.map((guest) => (
              <div className="admin-row" key={guest.id}>
                <div className="admin-row-main">
                  <span className="admin-email">{guest.name}</span>
                  <span className="muted admin-date">OTP {guest.otp}</span>
                </div>
                <div className="admin-row-actions">
                  <StatusBadge status={guest.status} />
                  <button
                    type="button"
                    className="secondary small"
                    onClick={() => regenerateOtp(event.id, guest.id)}
                  >
                    Regenerate OTP
                  </button>
                </div>
              </div>
            ))}
          </div>
          <Pagination page={page} totalPages={totalPages} onChange={setPage} />
        </>
      )}
    </div>
  );
}
