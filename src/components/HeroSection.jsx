import { memo } from 'react';
import './HeroSection.css';

const HeroSection = memo(() => {
  const handleScroll = () => {
    // Safe check for the element before scrolling
    document.getElementById('main-app-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero-section">
      <div className="hero-content">
        <h1 className="hero-title">
          Event Planner
        </h1>
        <p className="hero-description">
          Manage your guest list, RSVPs, and confirmations in one beautiful, responsive interface.
        </p>
        <button
          onClick={handleScroll}
          className="hero-button"
          aria-label="Get Started with the Event Planner"
        >
          Get Started
        </button>
      </div>
    </section>
  );
});

HeroSection.displayName = 'HeroSection';

export default HeroSection;
