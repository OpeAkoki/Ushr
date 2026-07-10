import { useState } from "react";
import { useGuestSearch } from "../../hooks/useGuestSearch.js";
import { Pagination } from "./Pagination.jsx";

export function GuestLinkView({ event }) {
  const [copiedId, setCopiedId] = useState(null);
  const { search, setSearch, page, setPage, totalPages, pageItems, totalCount } = useGuestSearch(
    event.guests
  );

  async function handleCopy(guest) {
    const url = `${window.location.origin}/g/${guest.token}`;
    await navigator.clipboard.writeText(url);
    setCopiedId(guest.id);
    setTimeout(() => setCopiedId(null), 1500);
  }

  return (
    <div className="panel">
      <h2>Guest links</h2>
      <p className="muted">
        Each guest gets a unique flashcard link with their QR code. Copy and send it to them
        directly.
      </p>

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
                  <span className="muted admin-date">/g/{guest.token}</span>
                </div>
                <div className="admin-row-actions">
                  <button
                    type="button"
                    className="secondary small"
                    onClick={() => handleCopy(guest)}
                  >
                    {copiedId === guest.id ? "Copied!" : "Copy link"}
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
