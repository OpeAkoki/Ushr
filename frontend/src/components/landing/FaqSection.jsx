import { useState } from "react";

const FAQS = [
  {
    q: "How do guests get their QR code?",
    a: "Add them manually or bulk-upload an Excel/CSV file — each guest gets a unique link with their own QR code automatically.",
  },
  {
    q: "What is the 6-digit code for?",
    a: "It's shown only on your admin dashboard — guests never see it, so a forwarded flashcard can't be used to self-admit.",
  },
  {
    q: "Can I run more than one event?",
    a: "Yes. Each event has its own guest list, seating setup, and flashcard colors.",
  },
  {
    q: "Can I change a guest's table or seat later?",
    a: "Yes, anytime, from Manage guests — changes show up on their flashcard immediately.",
  },
  {
    q: "Who can access the admin dashboard?",
    a: "Only accounts a super admin has granted access to.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="faq" className="landing-section landing-section-alt">
      <div className="landing-section-inner">
        <p className="landing-section-eyebrow">FAQ</p>
        <h2>Frequently asked questions</h2>
        <div className="faq-list">
          {FAQS.map((item, i) => {
            const open = openIndex === i;
            return (
              <div className={`faq-item ${open ? "is-open" : ""}`} key={item.q}>
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => setOpenIndex(open ? null : i)}
                  aria-expanded={open}
                >
                  {item.q}
                  <span className="faq-chevron">{open ? "−" : "+"}</span>
                </button>
                {open && <p className="faq-answer">{item.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
