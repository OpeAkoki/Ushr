const POINTS = [
  "Unique QR flashcard for every guest",
  "Table & seat assignments built in",
  "Live check-in status on your dashboard",
  "Bulk guest import from Excel or CSV",
];

export function AboutSection() {
  return (
    <section id="about" className="landing-section">
      <div className="landing-section-inner about-grid">
        <div>
          <p className="landing-section-eyebrow">About</p>
          <h2>Digital flashcards, not paper lists</h2>
          <p className="landing-section-copy">
            Ushr replaces printed guest lists and invites with tokenised digital flashcards. Every
            guest gets a unique, unguessable link with their own QR code — and only staff can admit
            them with the one-time code shown on your dashboard, so a screenshotted or forwarded
            invite can never be used to self-admit.
          </p>
        </div>
        <ul className="about-points">
          {POINTS.map((point) => (
            <li key={point}>
              <span className="about-points-check">✓</span>
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
