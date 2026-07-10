import { useRef } from "react";
import { AuthCard } from "../components/AuthCard.jsx";
import { ConfettiField } from "../components/ConfettiField.jsx";
import { BrandLink } from "../components/BrandLink.jsx";
import { AboutSection } from "../components/landing/AboutSection.jsx";
import { FeaturesStrip } from "../components/landing/FeaturesStrip.jsx";
import { HowItWorks } from "../components/landing/HowItWorks.jsx";
import { FaqSection } from "../components/landing/FaqSection.jsx";
import { LandingFooter } from "../components/landing/LandingFooter.jsx";

export function LandingPage() {
  const landingRef = useRef(null);

  return (
    <>
      <div className="landing" ref={landingRef}>
        <div className="landing-fx-layer">
          <ConfettiField containerRef={landingRef} />
        </div>

        <div className="landing-topbar">
          <BrandLink wordmarkClassName="landing-wordmark" />
          <nav className="landing-nav">
            <a href="#about">About</a>
            <a href="#features">Features</a>
            <a href="#how-it-works">How it works</a>
            <a href="#faq">FAQ</a>
          </nav>
        </div>

        <div className="landing-main">
          <div className="landing-center">
            <div className="landing-copy">
              <h1>Guest access, done right</h1>
              <p>Tokenised flashcards, live check-in, zero self-admits.</p>
            </div>
            <AuthCard />
          </div>
        </div>
      </div>

      <AboutSection />
      <FeaturesStrip />
      <HowItWorks />
      <FaqSection />
      <LandingFooter />
    </>
  );
}
