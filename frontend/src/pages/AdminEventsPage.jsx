import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEvents } from "../context/EventsContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { ColorPicker, DEFAULT_COLORS } from "../components/ColorPicker.jsx";
import { SeatingModeSelect } from "../components/SeatingModeSelect.jsx";
import { Avatar } from "../components/Avatar.jsx";
import { BrandLink } from "../components/BrandLink.jsx";

export function AdminEventsPage() {
  const navigate = useNavigate();
  const { events, createEvent } = useEvents();
  const { admin, logout } = useAuth();
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [venue, setVenue] = useState("");
  const [colors, setColors] = useState([...DEFAULT_COLORS]);
  const [seatingMode, setSeatingMode] = useState("table_seat");
  const [tableCount, setTableCount] = useState("10");
  const [seatCount, setSeatCount] = useState("10");

  const showTableCount = seatingMode === "table" || seatingMode === "table_seat";
  const showSeatCount = seatingMode === "seat" || seatingMode === "table_seat";

  function resetForm() {
    setName("");
    setDate("");
    setVenue("");
    setColors([...DEFAULT_COLORS]);
    setSeatingMode("table_seat");
    setTableCount("10");
    setSeatCount("10");
  }

  function handleLogout() {
    logout();
    navigate("/");
  }

  function handleCreate(e) {
    e.preventDefault();
    const id = createEvent({
      name,
      date,
      venue,
      colors,
      seatingMode,
      tableCount,
      seatCount,
    });
    resetForm();
    setShowForm(false);
    navigate(`/admin/events/${id}`);
  }

  return (
    <div className="dash">
      <div className="dash-topbar">
        <BrandLink />
        <div className="dash-topbar-actions">
          <span className="admin-chip">
            <Avatar initials={admin?.initials} size={28} />
            {admin?.name}
          </span>
          <button type="button" className="secondary small" onClick={handleLogout}>
            Log out
          </button>
        </div>
      </div>

      <div className="dash-container">
        <div className="panel">
          <div className="panel-head">
            <h1>Your events</h1>
            <button
              type="button"
              className={showForm ? "btn-secondary" : "btn-primary"}
              onClick={() => setShowForm((s) => !s)}
            >
              {showForm ? "Cancel" : "Create event"}
            </button>
          </div>

          {showForm && (
            <form className="event-form" onSubmit={handleCreate}>
              <label>
                Event name
                <input value={name} onChange={(e) => setName(e.target.value)} required />
              </label>
              <div className="form-row">
                <label>
                  Date
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                  />
                </label>
                <label>
                  Venue
                  <input value={venue} onChange={(e) => setVenue(e.target.value)} required />
                </label>
              </div>

              <label>
                Event colors
                <ColorPicker value={colors} onChange={setColors} />
              </label>

              <label>
                Seating
                <SeatingModeSelect value={seatingMode} onChange={setSeatingMode} />
              </label>

              <div className="form-row">
                <label className={!showTableCount ? "is-disabled" : ""}>
                  Number of tables
                  <input
                    type="number"
                    min="1"
                    value={tableCount}
                    onChange={(e) => setTableCount(e.target.value)}
                    disabled={!showTableCount}
                    required={showTableCount}
                  />
                </label>
                <label className={!showSeatCount ? "is-disabled" : ""}>
                  Number of seats
                  <input
                    type="number"
                    min="1"
                    value={seatCount}
                    onChange={(e) => setSeatCount(e.target.value)}
                    disabled={!showSeatCount}
                    required={showSeatCount}
                  />
                </label>
              </div>

              <button type="submit" className="btn-primary event-form-submit">
                Create event
              </button>
            </form>
          )}
        </div>

        {events.length === 0 ? (
          <div className="panel">
            <p className="muted">No events yet. Create your first event to get started.</p>
          </div>
        ) : (
          <div className="event-grid">
            {events.map((event) => (
              <button
                key={event.id}
                type="button"
                className="event-tile"
                onClick={() => navigate(`/admin/events/${event.id}`)}
              >
                <div className="event-tile-colors">
                  {event.colors.map((c) => (
                    <span key={c} className="event-tile-swatch" style={{ background: c }} />
                  ))}
                </div>
                <h3>{event.name}</h3>
                <p className="muted">
                  {new Date(event.date).toLocaleDateString()} · {event.venue}
                </p>
                <p className="muted">{event.guests.length} guests</p>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
