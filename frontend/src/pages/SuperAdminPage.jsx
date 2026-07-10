import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { BrandLink } from "../components/BrandLink.jsx";

const initialAdmins = [
  { email: "alice@example.com", status: "active", grantedAt: "2026-06-01", eventCount: 4 },
  { email: "ben@example.com", status: "invited", grantedAt: "2026-06-20", eventCount: 0 },
  { email: "chidi@example.com", status: "active", grantedAt: "2026-05-15", eventCount: 2 },
];

const loginLog = [
  { email: "alice@example.com", loggedInAt: "2026-07-04 09:12" },
  { email: "chidi@example.com", loggedInAt: "2026-07-03 18:45" },
  { email: "alice@example.com", loggedInAt: "2026-07-01 08:03" },
  { email: "chidi@example.com", loggedInAt: "2026-06-28 11:20" },
  { email: "alice@example.com", loggedInAt: "2026-06-24 14:57" },
];

const STATUS_LABEL = { active: "Active", invited: "Invited", revoked: "Revoked" };
const STATUS_BADGE = { active: "badge-success", invited: "badge-danger", revoked: "badge-neutral" };

function StatusBadge({ status }) {
  return <span className={`badge ${STATUS_BADGE[status]}`}>{STATUS_LABEL[status]}</span>;
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

export function SuperAdminPage() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [admins, setAdmins] = useState(initialAdmins);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function handleLogout() {
    logout();
    navigate("/");
  }

  function handleGrant(e) {
    e.preventDefault();
    const normalized = email.trim().toLowerCase();
    if (!normalized) return;

    const existing = admins.find((a) => a.email === normalized);
    if (existing) {
      if (existing.status === "revoked") {
        setAdmins((prev) =>
          prev.map((a) =>
            a.email === normalized ? { ...a, status: "invited", grantedAt: today() } : a
          )
        );
        setEmail("");
        setError("");
        return;
      }
      setError("That email already has admin access.");
      return;
    }

    setAdmins((prev) => [
      { email: normalized, status: "invited", grantedAt: today(), eventCount: 0 },
      ...prev,
    ]);
    setEmail("");
    setError("");
  }

  function handleRevoke(target) {
    setAdmins((prev) => prev.map((a) => (a.email === target ? { ...a, status: "revoked" } : a)));
  }

  function handleRestore(target) {
    setAdmins((prev) =>
      prev.map((a) => (a.email === target ? { ...a, status: "invited", grantedAt: today() } : a))
    );
  }

  const activeCount = admins.filter((a) => a.status !== "revoked").length;

  return (
    <div className="dash">
      <div className="dash-topbar">
        <BrandLink />
        <div className="dash-topbar-actions">
          <span className="badge badge-role">Super admin</span>
          <button type="button" className="secondary small" onClick={handleLogout}>
            Log out
          </button>
        </div>
      </div>

      <div className="dash-container">
        <div className="panel">
          <h1>Grant admin access</h1>
          <p className="muted">
            Give an email admin rights. They'll be able to create events and manage guests once
            they log in with that address.
          </p>
          <form className="grant-form" onSubmit={handleGrant}>
            <input
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">Grant admin access</button>
          </form>
          {error && <p className="error-text">{error}</p>}
        </div>

        <div className="dash-row">
        <div className="panel">
          <div className="panel-head">
            <h2>Admins</h2>
            <span className="muted">{activeCount} with access</span>
          </div>

          {admins.length === 0 ? (
            <p className="muted">No admins yet. Grant access to get started.</p>
          ) : (
            <div className="admin-list">
              {admins.map((admin) => (
                <div
                  className={`admin-row ${admin.status === "revoked" ? "admin-row-revoked" : ""}`}
                  key={admin.email}
                >
                  <div className="admin-row-main">
                    <span className="admin-email">{admin.email}</span>
                    <span className="muted admin-date">
                      Granted {admin.grantedAt} · {admin.eventCount}{" "}
                      {admin.eventCount === 1 ? "event" : "events"}
                    </span>
                  </div>
                  <div className="admin-row-actions">
                    <StatusBadge status={admin.status} />
                    {admin.status === "revoked" ? (
                      <button
                        type="button"
                        className="secondary small"
                        onClick={() => handleRestore(admin.email)}
                      >
                        Restore access
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="secondary small"
                        onClick={() => handleRevoke(admin.email)}
                      >
                        Revoke
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="panel">
          <div className="panel-head">
            <h2>Login activity</h2>
            <span className="muted">{loginLog.length} events</span>
          </div>

          {loginLog.length === 0 ? (
            <p className="muted">No logins recorded yet.</p>
          ) : (
            <table className="log-table">
              <thead>
                <tr>
                  <th>Admin</th>
                  <th>Logged in at</th>
                </tr>
              </thead>
              <tbody>
                {loginLog.map((entry, i) => (
                  <tr key={i}>
                    <td>{entry.email}</td>
                    <td className="muted">{entry.loggedInAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
        </div>
      </div>
    </div>
  );
}
