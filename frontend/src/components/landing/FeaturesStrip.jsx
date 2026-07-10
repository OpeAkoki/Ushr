const FEATURES = [
  { label: "QR Check-in", copy: "Guests scan their unique QR code for fast, secure entry." },
  { label: "OTP Verification", copy: "A one-time code on your dashboard confirms every admit." },
  { label: "Multi-Event", copy: "Run separate events, each with its own guests and design." },
  { label: "Bulk Import", copy: "Upload hundreds of guests at once from Excel or CSV." },
];

export function FeaturesStrip() {
  return (
    <section id="features" className="landing-section landing-section-alt">
      <div className="landing-section-inner">
        <p className="landing-section-eyebrow">Features</p>
        <h2>Everything you need to run the door</h2>
        <div className="features-grid">
          {FEATURES.map((f) => (
            <div key={f.label} className="feature-tile">
              <h3>{f.label}</h3>
              <p className="muted">{f.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
