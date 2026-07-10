const STEPS = [
  { title: "Guest gets their link", copy: "Each guest receives a unique flashcard link with their own QR code." },
  { title: "Scan & enter code", copy: "At the door, the code from your dashboard confirms their identity." },
  { title: "Access granted", copy: "Their flashcard flips to Access Granted with table & seat shown." },
  { title: "You track it live", copy: "Watch admissions update in real time from your dashboard." },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="landing-section">
      <div className="landing-section-inner">
        <p className="landing-section-eyebrow">How it works</p>
        <h2>From invite to check-in, four steps</h2>
        <div className="steps-grid">
          {STEPS.map((step, i) => (
            <div key={step.title} className="step-tile">
              <span className="step-number">{i + 1}</span>
              <h3>{step.title}</h3>
              <p className="muted">{step.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
