import { useState } from "react";
import { useParams } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { useEvents } from "../context/EventsContext.jsx";
import { orderByLuminance } from "../utils/color.js";

function seatLabel(event, guest) {
  const mode = event.seatingMode;
  const parts = [];
  if ((mode === "table" || mode === "table_seat") && guest.table) parts.push(`Table ${guest.table}`);
  if ((mode === "seat" || mode === "table_seat") && guest.seat) parts.push(`Seat ${guest.seat}`);
  return parts.length ? parts.join(" · ") : null;
}

export function GuestFlashcardPage() {
  const { token } = useParams();
  const { findGuestByToken, admitGuest } = useEvents();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const found = findGuestByToken(token);

  if (!found) {
    return (
      <div className="flashcard-page">
        <div className="flashcard">
          <div className="flashcard-body">
            <p className="muted">This guest link isn't valid.</p>
          </div>
        </div>
      </div>
    );
  }

  const { event, guest } = found;
  const admitted = guest.status === "admitted";
  const seat = seatLabel(event, guest);
  const [colorA, colorB] = event.colors?.length === 2 ? event.colors : ["#0a0a0a", "#ffffff"];
  // Darker of the two goes on the QR modules, lighter on its background, so
  // it stays scannable no matter which order the admin picked the colors in.
  const [qrDark, qrLight] = orderByLuminance(colorA, colorB);

  function handleCodeChange(value) {
    const digits = value.replace(/\D/g, "").slice(0, 6);
    setCode(digits);
    setError("");
    if (digits.length === 6) {
      if (digits === guest.otp) {
        admitGuest(event.id, guest.id);
      } else {
        setError("Incorrect code. Try again.");
        setCode("");
      }
    }
  }

  return (
    <div className="flashcard-page">
      <div className="flashcard">
        <div className="flashcard-header">
          <img src="/favicon.png" alt="" className="flashcard-brand" />
          <p className="flashcard-event">{event.name}</p>
          <p className="flashcard-meta">
            {new Date(event.date).toLocaleDateString()} · {event.venue}
          </p>
        </div>

        <div className="flashcard-body">
          <h1 className="flashcard-guest">{guest.name}</h1>

          <div className="flashcard-divider" />

          <div className="flashcard-qr">
            <QRCodeSVG value={guest.token} size={150} fgColor={qrDark} bgColor={qrLight} />
          </div>

          {admitted ? (
            <div className="flashcard-granted">
              <span className="badge badge-success flashcard-granted-badge">Access granted</span>
              {seat && <p className="flashcard-seat">{seat}</p>}
            </div>
          ) : (
            <div className="flashcard-code">
              <label>
                Enter 6-digit code
                <input
                  className="otp-input"
                  inputMode="numeric"
                  value={code}
                  onChange={(e) => handleCodeChange(e.target.value)}
                  placeholder="••••••"
                  autoFocus
                />
              </label>
              {error && <p className="error-text">{error}</p>}
            </div>
          )}

          <p className="flashcard-watermark">USHR {new Date().getFullYear()}</p>
        </div>
      </div>
    </div>
  );
}
