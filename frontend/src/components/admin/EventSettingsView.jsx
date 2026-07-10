import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { useEvents } from "../../context/EventsContext.jsx";
import { ColorPicker } from "../ColorPicker.jsx";
import { orderByLuminance } from "../../utils/color.js";

export function EventSettingsView({ event }) {
  const { updateEvent } = useEvents();
  const [colors, setColors] = useState(event.colors);
  const [justSaved, setJustSaved] = useState(false);
  const dirty = colors[0] !== event.colors[0] || colors[1] !== event.colors[1];
  const [qrDark, qrLight] = orderByLuminance(colors[0], colors[1]);

  function handleSave() {
    updateEvent(event.id, { colors });
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 1800);
  }

  return (
    <div className="panel">
      <h2>QR code colors</h2>
      <p className="muted">
        The rest of the flashcard stays black &amp; white — these two colors only apply to the
        guest's QR code. Changes apply to every guest's flashcard for this event.
      </p>

      <div className="event-settings-picker">
        <ColorPicker value={colors} onChange={setColors} />
      </div>

      <div className="event-settings-actions">
        <button
          type="button"
          className={`btn-primary ${justSaved ? "is-confirmed" : ""}`}
          disabled={!dirty}
          onClick={handleSave}
        >
          {justSaved ? "Saved ✓" : "Save changes"}
        </button>
      </div>

      <div className="flashcard-preview">
        <p className="muted sample-format-label">Preview</p>
        <div className="flashcard-preview-qr">
          <QRCodeSVG value="preview" size={120} fgColor={qrDark} bgColor={qrLight} />
        </div>
      </div>
    </div>
  );
}
