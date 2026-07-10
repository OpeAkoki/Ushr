export function LandingFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="landing-footer">
      <div className="landing-footer-inner">
        <div className="landing-footer-brand">
          <span className="brand">
            <img src="/favicon.png" alt="" className="brand-logo" />
            <span className="dash-wordmark">Ushr</span>
          </span>
          <p className="muted">Tokenised guest flashcards and live check-in for your events.</p>
        </div>

        <div className="landing-footer-links">
          <p className="landing-footer-heading">Explore</p>
          <a href="#about">About</a>
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
          <a href="#faq">FAQ</a>
        </div>

        <div className="landing-footer-links">
          <p className="landing-footer-heading">Account</p>
          <a href="/">Log in</a>
          <a href="/">Sign up</a>
        </div>

        <div className="landing-footer-links">
          <p className="landing-footer-heading">Contact</p>
          <a href="mailto:akokiopeyemi@gmail.com">akokiopeyemi@gmail.com</a>
          <a href="tel:+2348107436480">+234 810 743 6480</a>
        </div>
      </div>

      <p className="landing-footer-copyright">© {year} Ushr. All rights reserved.</p>
    </footer>
  );
}
