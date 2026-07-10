import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useEvents } from "../context/EventsContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { Avatar } from "../components/Avatar.jsx";
import { BrandLink } from "../components/BrandLink.jsx";
import { ManageGuestsView } from "../components/admin/ManageGuestsView.jsx";
import { GuestLinkView } from "../components/admin/GuestLinkView.jsx";
import { GuestStatusView } from "../components/admin/GuestStatusView.jsx";
import { EventSettingsView } from "../components/admin/EventSettingsView.jsx";

const VIEWS = [
  { key: "guests", label: "Manage guests" },
  { key: "links", label: "Guest link" },
  { key: "status", label: "Guest status" },
  { key: "settings", label: "Flashcard design" },
];

export function AdminEventPage() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const { events } = useEvents();
  const { admin, logout } = useAuth();
  const [activeView, setActiveView] = useState("guests");

  function handleLogout() {
    logout();
    navigate("/");
  }

  const event = events.find((e) => e.id === eventId);

  if (!event) {
    return (
      <div className="dash">
        <div className="dash-container">
          <div className="panel">
            <p className="muted">Event not found.</p>
            <button type="button" className="secondary small" onClick={() => navigate("/admin")}>
              Back to dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <BrandLink />

        <nav className="admin-sidebar-nav">
          <button type="button" className="sidebar-link" onClick={() => navigate("/admin")}>
            Dashboard
          </button>

          <span className="sidebar-heading">Management</span>
          {VIEWS.map((v) => (
            <button
              key={v.key}
              type="button"
              className={`sidebar-link ${activeView === v.key ? "active" : ""}`}
              onClick={() => setActiveView(v.key)}
            >
              {v.label}
            </button>
          ))}
        </nav>
      </aside>

      <div className="admin-main">
        <div className="admin-topbar">
          <div>
            <h2 className="admin-event-name">{event.name}</h2>
            <p className="muted">
              {new Date(event.date).toLocaleDateString()} · {event.venue}
            </p>
          </div>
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

        <div className="admin-content">
          {activeView === "guests" && <ManageGuestsView event={event} />}
          {activeView === "links" && <GuestLinkView event={event} />}
          {activeView === "status" && <GuestStatusView event={event} />}
          {activeView === "settings" && <EventSettingsView event={event} />}
        </div>
      </div>
    </div>
  );
}
